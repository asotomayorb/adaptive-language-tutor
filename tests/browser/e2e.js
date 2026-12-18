import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";
import assert from "node:assert/strict";

const port = 4173;
const baseUrl = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ["server/index.js"], {
  cwd: process.cwd(),
  env: { ...process.env, PORT: String(port) },
  stdio: "ignore"
});
let browser;

async function waitForServer() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    try {
      const response = await fetch(`${baseUrl}/api/health`);
      if (response.ok) return;
    } catch {}
    await delay(250);
  }
  throw new Error("The application server did not become ready.");
}


async function assertExampleTableScheme(body) {
  const activeTheme=await body.page().locator("body").getAttribute("data-color-theme");
  const expectedAccent=activeTheme==="por-defecto"?"rgb(102, 136, 173)":"rgb(57, 135, 122)";
  const expectedEven=activeTheme==="por-defecto"?"rgb(226, 236, 246)":"rgb(220, 236, 231)";
  const tables=body.locator("table.theory-examples-table, table.adjective-examples-table");
  for(let i=0;i<await tables.count();i++){
    const table=tables.nth(i);
    const metrics=await table.evaluate(el=>({
      width:getComputedStyle(el).borderLeftWidth,
      style:getComputedStyle(el).borderLeftStyle,
      color:getComputedStyle(el).borderLeftColor,
      even:el.querySelector("tbody tr:nth-child(even) td")?getComputedStyle(el.querySelector("tbody tr:nth-child(even) td")).backgroundColor:null
    }));
    assert.equal(metrics.width,"4px","every example table in every topic should use the Option 1 left accent");
    assert.equal(metrics.style,"solid","example accent should be a solid edge");
    assert.equal(metrics.color,expectedAccent,"every examples table should use the accent of the active palette");
    if(metrics.even) assert.equal(metrics.even,expectedEven,"example tables should use the active palette's subtle alternating row tint");
  }
}

async function assertTheoryTypography(page, body) {
  const sectionTitleStyle = el => {
    const style=getComputedStyle(el);
    return {size:style.fontSize,weight:style.fontWeight,color:style.color,lineHeight:style.lineHeight,letterSpacing:style.letterSpacing,align:style.textAlign};
  };
  const detailTitle=await page.locator(".section-detail-title").evaluate(sectionTitleStyle);
  const hierarchyTitle=await page.locator("#screen-theory > .screen-heading h1").evaluate(sectionTitleStyle);
  const statisticsTitle=await page.locator("#screen-stats > .screen-heading h1").evaluate(sectionTitleStyle);
  assert.deepEqual(detailTitle,hierarchyTitle,"Theory hierarchy and topic title must share identical section-title formatting");
  assert.deepEqual(detailTitle,statisticsTitle,"Theory and Statistics section titles must share identical formatting");
  assert.equal(detailTitle.size,"24px","section titles should use the common 24px size");
  assert.equal(await page.locator("#theory-breadcrumb").evaluate(el => getComputedStyle(el).fontSize), "12px", "route should use 12px");
  assert.equal(await page.locator("#theory-category").evaluate(el => getComputedStyle(el).fontSize), "11px", "category should use 11px");
  assert.equal(await page.locator("#theory-title").evaluate(el => getComputedStyle(el).fontSize), "22px", "topic title should use 22px");
  assert.equal(await page.locator("#theory-counter").evaluate(el => getComputedStyle(el).fontSize), "12px", "route-level counter should use 12px");
  assert.equal(await page.locator("#theory-counter").getAttribute("aria-label"), "Posición del tema", "the route counter should use the updated Tema nomenclature");
  assert.equal(await page.locator("#theory-breadcrumb").evaluate(el => getComputedStyle(el).whiteSpace), "nowrap", "the numbered unit route should remain on one line beside its counter");
  assert.ok(await page.locator("#theory-counter").evaluate(el => el.parentElement.classList.contains("theory-route-row")), "topic counter should share the route row");
  assert.ok(await page.locator("#theory-counter").evaluate(el => {
    const counter=el.getBoundingClientRect(), route=el.parentElement.getBoundingClientRect();
    return Math.abs(counter.top-route.top)<2 && counter.right<=route.right+1 && counter.right>route.left;
  }), "counter should be aligned at the far right of the route row");
  assert.equal(await body.locator(".theory-topic-intro").evaluate(el => getComputedStyle(el).fontSize), "15px", "introduction should use the common 15px content size");
  const headings = await body.locator(".theory-content-section h3").evaluateAll(nodes => nodes.map(el => ({size:getComputedStyle(el).fontSize, margin:getComputedStyle(el).marginTop})));
  assert.ok(headings.every(item => item.size === "17px" && item.margin === "4px"), "subsection/example headings should use 17px with a 4px top margin; actual: " + JSON.stringify(headings));
  const proseAndCells = await body.locator(".theory-content-section p, .theory-content-section li, .theory-content-section .theory-rule-list, .theory-content-section table tbody td, .theory-content-section table tbody td *").evaluateAll(nodes => nodes.map(el => getComputedStyle(el).fontSize));
  assert.ok(proseAndCells.every(size => size === "15px"), "introduction, explanations, rules and table body content should all use the same 15px size");
  const tables = body.locator("table");
  assert.ok(await tables.count() > 0, "developed topics should retain reference tables");
  for (let i=0; i<await tables.count(); i++) {
    const metrics = await tables.nth(i).evaluate(el => ({
      top:getComputedStyle(el).marginTop,
      bottom:getComputedStyle(el).marginBottom,
      layout:getComputedStyle(el).tableLayout,
      scrollerOverflowX:getComputedStyle(el.parentElement).overflowX,
      cellWrapping:[...el.querySelectorAll("th,td")].map(cell=>({overflowWrap:getComputedStyle(cell).overflowWrap,wordBreak:getComputedStyle(cell).wordBreak,hyphens:getComputedStyle(cell).hyphens})),
      clientWidth:el.clientWidth,
      scrollWidth:el.scrollWidth,
      right:el.getBoundingClientRect().right,      className:el.className,
      scroller:el.parentElement.getBoundingClientRect().toJSON(),
      scrollerScrollWidth:el.parentElement.scrollWidth,
      containerRight:el.parentElement.parentElement.getBoundingClientRect().right,
      headers:[...el.querySelectorAll("thead th")].map(cell => [getComputedStyle(cell).fontSize,getComputedStyle(cell).paddingTop,getComputedStyle(cell).paddingRight,getComputedStyle(cell).paddingBottom,getComputedStyle(cell).paddingLeft,getComputedStyle(cell).width,getComputedStyle(cell).backgroundColor,getComputedStyle(cell).color]),
      cells:[...el.querySelectorAll("tbody td")].map(cell => ({
        fontSize:getComputedStyle(cell).fontSize,
        fontWeight:getComputedStyle(cell).fontWeight,
        padding:[getComputedStyle(cell).paddingTop,getComputedStyle(cell).paddingRight,getComputedStyle(cell).paddingBottom,getComputedStyle(cell).paddingLeft],
        children:[...cell.querySelectorAll("*")].map(child=>({fontSize:getComputedStyle(child).fontSize,fontWeight:getComputedStyle(child).fontWeight,isItalian:child.classList.contains("theory-target-word")}))
      }))
    }));
    assert.equal(metrics.top, "3.5px", "table G should have a halved 3.5px top margin");
    assert.equal(metrics.bottom, "6px", "table G should have a halved 6px bottom margin");
    assert.equal(metrics.layout, "auto", "every Theory table must distribute columns from intrinsic content needs; fixed percentage layouts are not allowed");
    assert.equal(metrics.scrollerOverflowX, "auto", "each table gets its own horizontal scroll fallback");
    assert.ok(metrics.cellWrapping.every(cell=>cell.overflowWrap==="normal" && cell.wordBreak==="normal" && cell.hyphens==="none"), "no table cell may split or hyphenate a word");
    assert.ok(metrics.scroller.width <= metrics.containerRight - metrics.scroller.left + 1, "table scroller must remain inside the fixed reading viewport");
    assert.ok(metrics.scrollerScrollWidth >= metrics.scrollWidth - 1, "table scroller must expose the table width only when intrinsic unbreakable words exceed the viewport");
    assert.equal(await tables.nth(i).evaluate(el=>el.parentElement.classList.contains("theory-table-scroll")),true,"every Theory table must have its own overflow container; it should scroll only when its unbreakable words cannot fit");
    const expectedHorizontalPadding="8px";
    assert.ok(metrics.headers.length > 0 && metrics.headers.every(v => v[0]==="14px" && v[1]==="8px" && v[2]===expectedHorizontalPadding && v[3]==="8px" && v[4]===expectedHorizontalPadding), "table headers should use 8px padding on every side");
    const activeTheme=await page.locator("body").getAttribute("data-color-theme");
    const expectedHeaderColors=activeTheme==="por-defecto"?["rgb(169, 199, 229)","rgb(18, 54, 90)"]:["rgb(168, 206, 196)","rgb(23, 75, 69)"];
    assert.ok(metrics.headers.every(v => v[6]===expectedHeaderColors[0] && v[7]===expectedHeaderColors[1]), "table header colors mismatch: "+JSON.stringify({activeTheme,expectedHeaderColors,actual:metrics.headers.map(v=>[v[6],v[7]])}));
    const invalidCells=metrics.cells.filter(cell => cell.fontSize!=="15px" || cell.padding.join("|")!==`8px|${expectedHorizontalPadding}|8px|${expectedHorizontalPadding}` || cell.children.some(child=>child.fontSize!=="15px" || child.fontWeight!==(child.isItalian?"750":"400")));
    assert.equal(invalidCells.length,0,"table body typography/padding mismatch: "+JSON.stringify(invalidCells));
    const wordFlow=await tables.nth(i).locator("th,td").evaluateAll(cells=>cells.map(cell=>({wrap:getComputedStyle(cell).overflowWrap,word:getComputedStyle(cell).wordBreak,hyphens:getComputedStyle(cell).hyphens})));
    assert.ok(wordFlow.every(style=>style.wrap==="normal" && style.word==="normal" && style.hyphens==="none"),"no Theory table may split words or hyphenate them");
  }
}

try {
  await waitForServer();
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.addInitScript(() => {
    window.__spoken = [];
    const synth = {
      getVoices: () => [{ name: "Italian", lang: "it-IT" }, { name: "Spanish", lang: "es-CL" }],
      speak: utterance => { window.__spoken.push({ text:utterance.text, lang:utterance.lang }); setTimeout(() => utterance.onend?.(), 0); },
      cancel: () => {}, pause: () => {}, resume: () => {}, paused: false, speaking: false
    };
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: synth });
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; this.lang = ""; this.voice = null; } };
    const nativeFetch = window.fetch.bind(window);
    window.fetch = async (input, options = {}) => {
      const url = typeof input === "string" ? input : input.url;
      if (url.endsWith("/api/tts")) {
        const segment = JSON.parse(options.body);
        window.__spoken.push({ text:segment.text, lang:segment.locale });
        return new Response(new Blob(["mock-mp3"], { type:"audio/mpeg" }), {
          status:200, headers:{ "content-type":"audio/mpeg" }
        });
      }
      return nativeFetch(input, options);
    };
    window.__mediaGesture = false;
    document.addEventListener("click", () => { window.__mediaGesture = true; }, { capture:true });
    window.HTMLMediaElement.prototype.play = function() {
      if (!window.__mediaGesture) return Promise.reject(Object.assign(new Error("autoplay blocked"), { name:"NotAllowedError" }));
      Object.defineProperty(this, "paused", { configurable:true, value:false });
      this.dispatchEvent(new Event("play"));
      if (this.id === "speech-audio" && this.src.startsWith("blob:")) {
        setTimeout(() => {
          if (this.paused) return;
          this.currentTime = 1;
          Object.defineProperty(this, "duration", { configurable:true, value:1 });
          Object.defineProperty(this, "paused", { configurable:true, value:true });
          this.dispatchEvent(new Event("timeupdate"));
          this.dispatchEvent(new Event("ended"));
        }, 0);
      }
      return Promise.resolve();
    };
    const nativeLoad = window.HTMLMediaElement.prototype.load;
    window.HTMLMediaElement.prototype.load = function() {
      if (this.id === "speech-audio") return;
      return nativeLoad.call(this);
    };
    window.HTMLMediaElement.prototype.pause = function() { Object.defineProperty(this, "paused", { configurable:true, value:true }); this.dispatchEvent(new Event("pause")); };
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const navLayout = await page.locator(".bottom-nav").evaluate(nav => {
    const children=[...nav.children];
    const items=[...nav.querySelectorAll(".nav-item")];
    const centers=children.map(item=>{const r=item.getBoundingClientRect();return r.left+r.width/2;});
    const iconBoxes=items.map(item=>{
      const icon=item.querySelector(".nav-icon");
      const rect=icon.getBoundingClientRect();
      const svg=icon.querySelector("svg");
      const svgRect=svg?.getBoundingClientRect();
      return {width:rect.width,height:rect.height,svgWidth:svgRect?.width ?? null,svgHeight:svgRect?.height ?? null,svgContained:!svg || (svgRect.left>=rect.left-1 && svgRect.right<=rect.right+1 && svgRect.top>=rect.top-1 && svgRect.bottom<=rect.bottom+1)};
    });
    return {count:children.length,centers,iconBoxes};
  });
  assert.equal(navLayout.count,5,"bottom navigation must retain five evenly distributed slots");
  const centerGaps=navLayout.centers.slice(1).map((center,index)=>center-navLayout.centers[index]);
  assert.ok(centerGaps.every(gap=>Math.abs(gap-centerGaps[0])<2),"bottom navigation slots must be evenly distributed");
  assert.ok(navLayout.iconBoxes.every(box=>box.width===32 && box.height===32),"all navigation icons must use a fixed 32px box");
  assert.ok(navLayout.iconBoxes.every(box=>box.svgWidth===null || (box.svgWidth===26 && box.svgHeight===26 && box.svgContained)),"inline SVG must have fixed dimensions and remain inside its icon box");
  const backgroundMusic = page.locator("#background-music");
  assert.ok((await backgroundMusic.getAttribute("src"))?.includes("haydn-op-3-no-5-ii-andante-cantabile.mp3"), "the playlist controller should set Haydn as the initial source");
  assert.equal(await backgroundMusic.evaluate(audio => audio.loop), false, "playlist looping must advance complete tracks rather than repeat only one track");
  assert.ok(await backgroundMusic.evaluate(audio => audio.src.endsWith("/audio/haydn-op-3-no-5-ii-andante-cantabile.mp3")), "Haydn must be the first background track");
  await backgroundMusic.evaluate(audio => audio.dispatchEvent(new Event("ended")));
  assert.ok(await backgroundMusic.evaluate(audio => audio.src.endsWith("/audio/air-on-the-g-string.mp3")), "Bach must follow Haydn");
  await backgroundMusic.evaluate(audio => audio.dispatchEvent(new Event("ended")));
  assert.ok(await backgroundMusic.evaluate(audio => audio.src.endsWith("/audio/haydn-op-3-no-5-ii-andante-cantabile.mp3")), "the playlist must loop back to Haydn after Bach");
  const audioTrigger = page.locator("#audio-settings-toggle");
  assert.equal(await audioTrigger.isVisible(), true, "the global header should expose one unified audio selector");
  await audioTrigger.dispatchEvent("click");
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.paused), false, "the first click after blocked launch autoplay should unlock background music without requiring section navigation");
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable:true, value:true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.paused), true, "background music must pause as soon as the app becomes hidden");
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { configurable:true, value:false });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.paused), false, "background music may resume after the app returns to the foreground when enabled");
  await page.evaluate(() => window.dispatchEvent(new Event("pagehide")));
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.paused), true, "pagehide must stop background music when the app is left");
  await audioTrigger.dispatchEvent("click");
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.paused), false, "a foreground user interaction may restart music after returning from pagehide");
  const audioDialog = page.locator("#audio-settings");
  assert.equal(await audioDialog.isVisible(), true, "audio selector should expand its settings");
  assert.equal(await page.locator("#background-music-enabled").isChecked(), true, "background music should attempt to start automatically when browser policy permits");
  assert.equal(await page.locator("#speech-enabled").isChecked(), true, "spoken pronunciation should start enabled");
  assert.equal(await page.locator("#speech-engine").inputValue(), "edge", "Edge MP3 should be the default speech engine");
  await page.locator("#speech-engine").selectOption("device");
  assert.equal(await page.locator("#speech-engine").inputValue(), "device", "the system voice must remain available as an explicit fallback");
  await page.reload({ waitUntil:"domcontentloaded" });
  await page.locator("#audio-settings-toggle").click();
  assert.equal(await page.locator("#speech-engine").inputValue(), "device", "the selected speech engine must persist after reload");
  await page.locator("#speech-engine").selectOption("edge");
  const musicPausedAtStart = await page.locator("#background-music").evaluate(audio => audio.paused);
  if (musicPausedAtStart && await page.locator("#background-music-enabled").isChecked()) {
    await page.locator("#background-music-enabled").uncheck();
  }
  if (!await page.locator("#background-music-enabled").isChecked()) {
    await page.locator("#background-music-enabled").check();
  }
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.paused), false, "a direct switch interaction should start playback");
  assert.equal(await page.locator("#speech-enabled").isChecked(), true, "music playback must not disable spoken pronunciation");
  await page.locator("#background-music-enabled").uncheck();
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.paused), true, "music switch should pause playback");
  await page.locator("#audio-volume").evaluate(el => { el.value = "62"; el.dispatchEvent(new Event("input", { bubbles:true })); });
  assert.equal(await page.locator("#audio-volume").inputValue(), "62", "general volume slider should retain the exact percentage");
  assert.equal(await page.locator("#background-music").evaluate(audio => audio.volume), 0.62, "native media volume should match the selected percentage");
  assert.equal(await page.locator("#audio-volume-value").textContent(), "62%", "volume percentage should update live");
  await page.locator("#speech-enabled").uncheck();
  assert.equal(await page.locator("#speech-enabled").isChecked(), false, "spoken pronunciation switch should disable TTS");
  await page.locator("#speech-enabled").check();
  assert.equal(await page.locator("#speech-enabled").isChecked(), true, "spoken pronunciation switch should re-enable TTS");
  await page.locator("#audio-settings-close").click();
  const appearanceToggle = page.locator("#appearance-toggle");
  assert.equal(await appearanceToggle.count(), 1, "the global header should expose a palette icon");
  assert.equal(await appearanceToggle.isVisible(), true, "the global palette icon should be visible");
  assert.equal(await appearanceToggle.locator("svg.palette-icon .paint-dot").count(), 4, "the painter palette icon should show four colored paint dabs");
  assert.deepEqual(await appearanceToggle.locator("svg.palette-icon .paint-dot").evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).fill)), ["rgb(232, 93, 85)","rgb(242, 201, 76)","rgb(76, 159, 232)","rgb(88, 185, 135)"], "palette paint dabs should use distinct vivid colors");
  await appearanceToggle.click();
  assert.equal(await page.locator("#color-theme-picker").isVisible(), true, "the global palette icon should open the color chooser");
  assert.equal(await page.locator('[data-color-theme-choice="por-defecto"]').getAttribute("aria-pressed"), "true", "Por defecto should be selected for new users");
  assert.equal(await page.locator("body").getAttribute("data-color-theme"), "por-defecto", "new users should start with the monochrome blue palette");
  assert.equal(await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor), "rgb(243, 246, 250)", "Por defecto should use a cool blue-tinted background");
  assert.equal(await page.locator("#screen-theory > .screen-heading h1").evaluate(el => getComputedStyle(el).color), "rgb(36, 71, 106)", "Por defecto should use deep blue for section titles");
  await page.locator('[data-color-theme-choice="verde"]').click();
  assert.equal(await page.locator("body").getAttribute("data-color-theme"), "verde", "the alternate palette should activate from the color chooser");
  assert.equal(await page.locator("body").evaluate(el => getComputedStyle(el).backgroundColor), "rgb(234, 243, 240)", "the alternate palette should apply the requested page background");
  assert.equal(await page.locator("#screen-theory > .screen-heading h1").evaluate(el => getComputedStyle(el).color), "rgb(36, 95, 89)", "the alternate palette should apply the requested section-title color");
  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await page.locator("body").getAttribute("data-color-theme"), "verde", "the selected palette should persist after reload");
  await page.locator("#appearance-toggle").click();
  assert.equal(await page.locator("#color-theme-picker [data-color-theme-choice]").count(),2,"only Por defecto and Verde should remain available");
  assert.deepEqual(await page.locator("#color-theme-picker [data-color-theme-choice]").evaluateAll(nodes=>nodes.map(node=>node.dataset.colorThemeChoice)),["por-defecto","verde"],"palette order should be Por defecto, Verde");
  await page.locator('[data-color-theme-choice="por-defecto"]').click();
  await page.locator("#theory-tree .theory-unit-row").first().click();
  const checkHierarchyPalette = async ({levelBg,levelText="rgb(255, 255, 255)",unitBg,unitNumber,unitName,topicName,label}) => {
    assert.equal(await page.locator("#theory-level-heading").evaluate(el=>getComputedStyle(el).backgroundColor),levelBg,label+" level cell should use the deepest palette color");
    assert.equal(await page.locator("#theory-level-heading").evaluate(el=>getComputedStyle(el).color),levelText,label+" level title should retain palette contrast");
    assert.equal(await page.locator("#theory-tree .theory-unit-row").first().evaluate(el=>getComputedStyle(el).backgroundColor),unitBg,label+" unit cell should use the lighter hierarchy color");
    assert.equal(await page.locator("#theory-tree .theory-unit-number").first().evaluate(el=>getComputedStyle(el).color),unitNumber,label+" unit number should use the dark hierarchy color");
    assert.equal(await page.locator("#theory-tree .theory-unit-name").first().evaluate(el=>getComputedStyle(el).color),unitName,label+" unit title should use the medium hierarchy color");
    assert.equal(await page.locator("#theory-tree .theory-tree-topic-name").first().evaluate(el=>getComputedStyle(el).color),topicName,label+" topic title should use the medium hierarchy color");
  };
  await checkHierarchyPalette({levelBg:"rgb(36, 71, 106)",unitBg:"rgb(220, 232, 245)",unitNumber:"rgb(36, 71, 106)",unitName:"rgb(49, 95, 140)",topicName:"rgb(49, 95, 140)",label:"Por defecto"});
  await page.locator("#appearance-toggle").click();
  await page.locator('[data-color-theme-choice="verde"]').click();
  assert.equal(await page.locator("body").getAttribute("data-color-theme"),"verde","green palette should activate");
  assert.equal(await page.locator("body").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(234, 243, 240)","green palette should retain its page background");
  assert.equal(await page.locator("#screen-theory > .screen-heading").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(234, 243, 240)","green Theory sticky heading spacing should match the page background");
   assert.equal(await page.locator("#screen-theory > .screen-heading h1").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(234, 243, 240)","green Theory section title background should match the page background");
  assert.equal(await page.locator("#screen-theory > .screen-heading h1").evaluate(el=>getComputedStyle(el).color),"rgb(36, 95, 89)","green section title should remain dark green");
  await checkHierarchyPalette({levelBg:"rgb(36, 95, 89)",levelText:"rgb(255, 255, 255)",unitBg:"rgb(220, 236, 231)",unitNumber:"rgb(36, 95, 89)",unitName:"rgb(57, 135, 122)",topicName:"rgb(57, 135, 122)",label:"Verde"});
  await page.reload({waitUntil:"networkidle"});
  assert.equal(await page.locator("body").getAttribute("data-color-theme"),"verde","green palette should persist after reload");
  await page.locator("#theory-tree .theory-unit-row").first().click();
  await checkHierarchyPalette({levelBg:"rgb(36, 95, 89)",levelText:"rgb(255, 255, 255)",unitBg:"rgb(220, 236, 231)",unitNumber:"rgb(36, 95, 89)",unitName:"rgb(57, 135, 122)",topicName:"rgb(57, 135, 122)",label:"Verde after reload"});
  await page.evaluate(()=>localStorage.setItem("adaptive-language-tutor.color-theme","azul"));
  await page.reload({waitUntil:"networkidle"});
  assert.equal(await page.locator("body").getAttribute("data-color-theme"),"por-defecto","retired blue preferences should migrate to Por defecto");
  assert.equal(await page.evaluate(()=>localStorage.getItem("adaptive-language-tutor.color-theme")),"por-defecto","migrated blue preference should be persisted");
  await page.evaluate(()=>localStorage.setItem("adaptive-language-tutor.color-theme","naranjo-monocolor"));
  await page.reload({waitUntil:"networkidle"});
  assert.equal(await page.locator("body").getAttribute("data-color-theme"),"por-defecto","retired orange preferences should migrate to Por defecto");
  assert.equal(await page.evaluate(()=>localStorage.getItem("adaptive-language-tutor.color-theme")),"por-defecto","migrated palette preference should be persisted");
  await page.locator("#appearance-toggle").click();
  await page.locator('[data-color-theme-choice="verde"]').click();
  await page.locator("#theory-tree .theory-unit-row").first().click();
  const semanticIcons=await page.locator("#theory-tree .theory-category-icon--grammar svg, #theory-tree .theory-category-icon--expressions svg").evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).stroke));
  assert.ok(semanticIcons.length>=2 && semanticIcons.includes("rgb(198, 40, 40)") && semanticIcons.includes("rgb(121, 85, 72)"),"retiring orange palettes must not alter semantic SVG colors");
  const rowsForABC=page.locator("#theory-tree .theory-unit-row");
  let abcCount=await page.locator("#theory-tree .vocabulary-abc-glyph .abc-letter").count();
  for(let i=0;i<await rowsForABC.count() && !abcCount;i++){
    await rowsForABC.nth(i).click();
    abcCount=await page.locator("#theory-tree .vocabulary-abc-glyph .abc-letter").count();
  }
  const abcColors=await page.locator("#theory-tree .vocabulary-abc-glyph .abc-letter").evaluateAll(nodes=>[...new Set(nodes.map(node=>getComputedStyle(node).color))].sort());
  assert.deepEqual(abcColors,["rgb(217, 119, 54)","rgb(46, 139, 101)","rgb(47, 110, 158)"],"ABC letters should keep their semantic colors");
  assert.deepEqual(pageErrors, [], "the app should initialize without uncaught browser errors");
  await page.locator("#screen-theory").waitFor({ state: "visible" });
  const theoryHeadingTop = await page.locator("#screen-theory > .screen-heading").evaluate(el => el.getBoundingClientRect().top);
  const theoryHeadingHeight = await page.locator("#screen-theory > .screen-heading").evaluate(el => el.getBoundingClientRect().height);
  assert.equal(theoryHeadingHeight, 42, "all section headings should reserve the same 42px screen row");
  assert.equal(await page.locator("#welcome-screen").isVisible(), false, "the app should open directly on its available section");
  assert.equal(await page.locator("#nav-language-button").isVisible(), true, "the central language icon should be visible immediately");
  const languageOptions = page.locator(".language-mosaic [data-language]");
  await page.locator("#nav-language-button").click();
  assert.equal(await page.locator("#language-picker").isVisible(), true, "the central icon should open language selection");
  assert.equal(await languageOptions.count(), 1, "Italian should be the only visible language option");
  assert.equal(await languageOptions.first().getAttribute("data-language"), "Italiano");
  await languageOptions.first().click();  await page.locator("#screen-theory").waitFor({ state: "visible" });

  const routeButton = page.locator('.bottom-nav [data-screen="route"]');
  const trainingButton = page.locator('.bottom-nav [data-screen="exercises"]');
  assert.equal(await routeButton.isDisabled(), true, "Route must remain visible but disabled");
  assert.equal(await trainingButton.isDisabled(), true, "Training must remain visible but disabled");
  assert.equal(await page.locator("#nav-language-button").isVisible(), true, "central language selector should be visible");
  assert.equal(await page.locator("#selected-language-flag").innerText(), "🇮🇹");
  assert.equal(await page.locator('.bottom-nav [data-screen="theory"]').isEnabled(), true);
  assert.equal(await page.locator('.bottom-nav [data-screen="stats"]').isEnabled(), true);

  await page.locator("#nav-language-button").click();
  assert.equal(await page.locator("#language-picker").isVisible(), true, "central icon should open the language picker");
  assert.equal(await page.locator(".language-mosaic [data-language]").count(), 1);
  await page.locator("#language-cancel").click();
  assert.equal(await page.locator("#screen-theory").isVisible(), true, "cancel should keep the current section");

  assert.equal(await page.locator("#screen-theory .screen-heading h1").evaluate(el => getComputedStyle(el).textAlign), "center", "section titles should remain centered");
  assert.equal(await page.locator("#theory-level-heading").innerText(), "Nivel A1 · Principiante", "the level should remain as the first hierarchy heading");
  const unitRows = page.locator("#theory-tree .theory-unit-row");
  assert.equal(await unitRows.count(), 6, "A1 should preserve its six-unit hierarchy");
  assert.deepEqual(await page.locator("#theory-tree .theory-unit-number").allInnerTexts(), ["1.","2.","3.","4.","5.","6."], "only units should carry Arabic numbering");
  const expectedUnitTopicCounts=[4,6,6,4,5,4];
  for(let unitIndex=0;unitIndex<expectedUnitTopicCounts.length;unitIndex++){
    await unitRows.nth(unitIndex).click();
    assert.equal(await page.locator("#theory-tree .theory-tree-topic").count(),expectedUnitTopicCounts[unitIndex],"A1 topic distribution should remain balanced and aligned with unit titles");
    await unitRows.nth(unitIndex).click();
  }
  await unitRows.nth(0).click();
  assert.equal(await unitRows.nth(0).getAttribute("aria-expanded"), "true", "the first unit should expand");
  assert.ok(await page.locator("#theory-tree .theory-tree-topic").count() > 0, "the expanded unit should reveal its topics");
  const bookCategoryIcon=page.locator("#theory-tree .theory-category-icon--grammar svg");
  const chatCategoryIcon=page.locator("#theory-tree .theory-category-icon--expressions svg");
  assert.ok(await bookCategoryIcon.count()>0,"grammar topics should use the book illustration");
  assert.equal(await bookCategoryIcon.first().evaluate(el=>getComputedStyle(el).stroke),"rgb(198, 40, 40)","the book illustration should be red");
  assert.ok(await chatCategoryIcon.count()>0,"expression topics should use the speech-bubble illustration");
  assert.equal(await chatCategoryIcon.first().evaluate(el=>getComputedStyle(el).stroke),"rgb(121, 85, 72)","speech bubbles should be coffee brown");
  assert.equal(await page.locator("#theory-tree .theory-tree-topic").first().locator(".theory-tree-topic-name").innerText(), "Pronombres y ser/estar", "Unit 1 should explain subject pronouns and core verbs before personal expressions");
  assert.equal(await page.locator("#theory-tree .theory-tree-topic .theory-unit-number").count(), 0, "topics must not receive unit numbering");
  assert.equal(await page.locator("#theory-tree .theory-tree-connector").count(), 0, "topics must not retain duplicate branch connectors");
  assert.equal(await page.locator("#theory-tree .theory-tree-marker").evaluateAll(nodes => nodes.every(el => getComputedStyle(el).display === "none")), true, "topic bullets should be removed while category glyphs remain");
  const abcLetters=page.locator("#theory-tree .theory-category-icon--vocabulary .abc-letter");
  if(await abcLetters.count()===3) assert.deepEqual(await abcLetters.evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).color)),["rgb(47, 110, 158)","rgb(217, 119, 54)","rgb(46, 139, 101)"],"ABC letters should retain their three distinct blue, orange and green colors");
  const unitOneTopics = page.locator("#theory-tree .theory-tree-topic");
  assert.equal(await unitOneTopics.count(), 4, "Unit 1 should contain exactly four focused topics");
  const unitOneChecks = [
    { title:"Pronombres y ser/estar", term:"Essere", paired:"Stare" },
    { title:"Saludos y despedidas", term:"Buongiorno", paired:"Buonasera" },
    { title:"Decir el nombre", term:"Mi chiamo", paired:"Come si chiama?" },
    { title:"Cómo estás", term:"Come stai?", paired:"Come sta?" }
  ];
  for (let i = 0; i < unitOneChecks.length; i++) {
    await unitOneTopics.nth(i).click();
    assert.equal(await page.locator("#theory-title").innerText(), unitOneChecks[i].title, "Unit 1 topic title should match its content");
    const topicBody = page.locator("#theory-description");
    const topicText = await topicBody.innerText();
    assert.equal(await topicBody.locator(".theory-topic-content").count(),1,"Unit 1 should use the shared topic wrapper");
    assert.equal(await topicBody.locator(".theory-topic-intro").count(),1,"Unit 1 should use the shared introduction block");
    const introText=(await topicBody.locator(".theory-topic-intro").innerText()).replace(/\s+/g," ").trim();
    assert.ok(introText.length<=320,"Unit 1 introductions should remain concise and scannable");
    await assertTheoryTypography(page, topicBody);
    await assertExampleTableScheme(topicBody);
    assert.ok(await topicBody.locator(".theory-content-section").count()>0,"Unit 1 reference content should use shared sections");
    assert.equal(await topicBody.locator(".speak-button").count(),0,"Unit 1 should not show Play or speaker buttons");
    const detailCategoryIcon=page.locator("#theory-category .theory-category-icon");
    if(i===0) assert.equal(await detailCategoryIcon.locator(".category-icon-book").evaluate(el=>getComputedStyle(el).stroke),"rgb(198, 40, 40)","grammar book icon should stay red in topic detail");
    if(i>0) assert.equal(await detailCategoryIcon.locator(".category-icon-chat").evaluate(el=>getComputedStyle(el).stroke),"rgb(121, 85, 72)","expression chat icon should stay coffee brown in topic detail");
    const allUnitOneTableCells = page.locator("#theory-description table tbody td");
    assert.ok(await allUnitOneTableCells.count() > 0, "each Unit 1 topic should render its comparison table");
    assert.ok((await allUnitOneTableCells.evaluateAll(cells => cells.map(cell => getComputedStyle(cell).fontSize))).every(size => size === "15px"), "all Unit 1 topic table body cells should use the common 15px mobile size");
    assert.ok(topicText.includes(unitOneChecks[i].term), "Unit 1 topic should contain its own relevant Italian content");
    assert.ok(topicText.toLowerCase().includes(unitOneChecks[i].paired.toLowerCase()), "Unit 1 topic should include its related variant or concept");
    if(i>0) assert.deepEqual((await page.locator("#theory-description table").first().locator("thead th").allInnerTexts()).map(value => value.toLowerCase()), ["italiano","español"], "bilingual Unit 1 tables should use Italian and Spanish headings");
    if(i>0) assert.equal(await topicBody.locator("table.theory-examples-table").count(),1,"every Unit 1 expression topic should use the established examples-table format");
    if (i === 1) {
      const greetingCell = page.locator("#theory-description table tbody tr").first().locator("td").first();
      assert.equal(await greetingCell.locator(".theory-speech-variant").count(), 2, "paired greeting variants should share one cell with separate speech controls");
      assert.ok((await greetingCell.innerText()).includes("Buonasera"), "the second greeting variant should remain in the same cell");
      const greetingTable = page.locator("#theory-description .theory-greetings-table");
      const columnWidths = await greetingTable.locator("thead th").evaluateAll(nodes=>nodes.map(node=>Math.round(node.getBoundingClientRect().width)));
      assert.equal(await greetingTable.evaluate(el=>getComputedStyle(el).tableLayout),"auto","greeting columns should follow their content rather than a fixed equal split");
      assert.equal(await greetingCell.locator(".theory-speech-variant").first().evaluate(el=>getComputedStyle(el).whiteSpace),"normal","Italian greeting phrases should wrap instead of pushing the Spanish column");
    }
    if (i === 2) {
      assert.ok(topicText.includes("chiamarsi") && topicText.includes("io mi chiamo") && topicText.includes("tu ti chiami") && topicText.includes("Lei si chiama"),"the reflexive verb chiamarsi must be explained before name examples");
      const nameQuestionCell = page.locator("#theory-description table tbody tr").nth(1).locator("td").first();
      assert.equal(await nameQuestionCell.locator(".theory-speech-variant").count(), 2, "formal and informal name questions should share one cell with separate speech controls");
    }
    if (i === 3) {
      assert.ok(topicText.includes("tu stai") && topicText.includes("Lei sta") && topicText.includes("io sto"),"stare forms must be clarified before asking and answering about someone's condition");
      const stateQuestionCell = page.locator("#theory-description table tbody tr").first().locator("td").first();
      assert.equal(await stateQuestionCell.locator(".theory-speech-variant").count(), 2, "formal and informal state questions should share one cell with separate speech controls");
    }
    if (i === 0) {
      assert.ok(topicText.includes("omitirse el pronombre sujeto") && topicText.includes("Lei") && topicText.includes("tercera persona singular"), "Unit 1 should explain subject omission and formal Lei agreement");
      assert.equal(await page.locator("#theory-description .theory-verb-comparison-table tbody tr td:first-child .theory-target-tap").count(),8,"all Unit 1 person labels, including lui and lei separately, should be pronounceable");
      assert.ok(topicText.includes("Sono di Santiago.") && topicText.includes("Sto bene."), "essere and stare should be contextualized with Italian examples");
      const verbHeading = page.locator("#theory-description h3").nth(1);
      assert.equal(await verbHeading.innerText(), "Verbos Essere (ser) y Stare (estar)", "Italian terms in topic headings should be bold-italic and translated without quote marks");
      assert.equal(await verbHeading.locator("em").count(), 2, "Italian terms should be italicized only in the heading");
      assert.ok(await verbHeading.locator("em").evaluateAll(nodes=>nodes.every(node=>getComputedStyle(node).fontWeight==="750")),"Italian terms in headings must also be bold");
      assert.ok(!(await verbHeading.innerText()).includes("«") && !(await verbHeading.innerText()).includes("»"),"Italian expressions must not retain angle quote delimiters");      const introItalian=page.locator("#theory-description .theory-topic-intro .theory-target-word").first();
      assert.equal(await introItalian.evaluate(el=>getComputedStyle(el).fontStyle),"italic","Italian expressions in prose must be italic");
      assert.equal(await introItalian.evaluate(el=>getComputedStyle(el).fontWeight),"750","Italian expressions in prose must be bold");
      const tableItalian=page.locator("#theory-description table .theory-target-word").first();
      assert.equal(await tableItalian.evaluate(el=>getComputedStyle(el).fontStyle),"normal","Italian expressions in tables must not be italic");
      assert.equal(await tableItalian.evaluate(el=>getComputedStyle(el).fontWeight),"750","Italian expressions in tables must remain bold");
      const verbTable = page.locator("#theory-description table").nth(1);
      assert.deepEqual((await verbTable.locator("thead th").allInnerTexts()).map(value => value.toLowerCase()), ["persona","essere","stare"], "table headers must remain plain, without italics, quotes or translations");
      assert.equal(await verbTable.locator("thead em").count(), 0, "table headers must not inherit Italian title formatting");
      const verbTableSizes = await verbTable.locator("tbody tr").first().locator("td").evaluateAll(cells => cells.map(cell => getComputedStyle(cell).fontSize));
      assert.equal(new Set(verbTableSizes).size, 1, "all columns in the final verb table should use the same font size");
    }
    assert.equal(await page.locator("#theory-description .theory-variant-separator").evaluateAll(nodes=>nodes.some(node=>node.textContent.includes("//"))),false,"Unit 1 variants must use a single slash separator");
    const italianTargets = page.locator("#theory-description table tbody td:first-child .theory-target-word");
    assert.ok(await italianTargets.count() > 0, "each Unit 1 topic should expose Italian target expressions in its content tables");
    const italianCellSize = await page.locator("#theory-description table").first().locator("tbody tr").first().locator("td").first().locator(".theory-target-word").first().evaluate(el => getComputedStyle(el).fontSize);
    const spanishCellSize = await page.locator("#theory-description table").first().locator("tbody tr").first().locator("td").nth(1).evaluate(el => getComputedStyle(el).fontSize);
    assert.equal(spanishCellSize, italianCellSize, "Spanish translations should match Italian text size in bilingual tables");
    if (i === 1) {
      const greetingCell = page.locator("#theory-description table").first().locator("tbody tr").first().locator("td").first();
      const variants = greetingCell.locator(".theory-speech-variant .theory-target-tap");
      assert.equal(await variants.count(), 2, "slash-separated phrases should expose independent tappable pronunciation targets");
      for (let variantIndex = 0; variantIndex < 2; variantIndex++) {
        await variants.nth(variantIndex).click();
        await page.waitForFunction(count => window.__spoken?.length >= count, variantIndex + 1);
        const expected = await variants.nth(variantIndex).getAttribute("data-speak");
        assert.equal(await page.evaluate(() => window.__spoken.at(-1).text), expected, "each variant control should pronounce only its own phrase");
      }
    }
    await page.locator("#theory-back").click();
  }
  assert.equal(await page.locator("#screen-theory .screen-heading").evaluate(el => getComputedStyle(el).position), "sticky", "only the Theory section heading should stick in the hierarchy menu");
  assert.equal(await page.locator("#theory-level-heading").evaluate(el => getComputedStyle(el).position), "static", "stage heading should scroll normally");
  assert.equal(await page.locator("#theory-tree .theory-tree-unit.is-expanded .theory-unit-row").evaluate(el => getComputedStyle(el).position), "static", "expanded unit heading should scroll normally");
  assert.equal(await page.locator("#theory-tree .theory-tree-topic").first().evaluate(el => getComputedStyle(el).backgroundColor), "rgba(0, 0, 0, 0)", "topics should remain visually open rather than becoming cards");
  assert.equal(await page.locator("#theory-tree .theory-tree-topic").first().locator(".theory-topic-completion-slot").count(), 1, "topics should reserve a left slot for future Route completion checks");
  assert.equal(await page.locator("#theory-tree .theory-tree-branches").first().evaluate(el => parseFloat(getComputedStyle(el).marginLeft)) >= 34, true, "topics should be indented to make room for future checks");

  assert.equal(await page.locator("#theory-tree .theory-tree-unit").first().evaluate(el => getComputedStyle(el).borderLeftWidth), "0px", "unit hierarchy should use the approved blue cells without a duplicate branch border");
  const hierarchyFontSizes = await page.locator("#theory-level-heading, #theory-tree .theory-unit-name, #theory-tree .theory-tree-topic-name").evaluateAll(nodes => nodes.map(el => getComputedStyle(el).fontSize));
  assert.ok(hierarchyFontSizes.every(size => size === "16px"), "level, unit and topic labels should share the A1 heading font size");
  await unitRows.nth(1).click();
  assert.equal(await page.locator("#theory-tree .theory-unit-row[aria-expanded='true']").count(), 1, "only one unit may remain expanded at a time");
  assert.equal(await unitRows.nth(0).getAttribute("aria-expanded"), "false", "opening another unit should collapse the previous one");
  assert.equal(await unitRows.nth(1).getAttribute("aria-expanded"), "true", "the newly selected unit should be expanded");
  const unitTwoTopics = page.locator("#theory-tree .theory-tree-topic");
  assert.deepEqual(await unitTwoTopics.locator(".theory-tree-topic-name").allInnerTexts(), ["Artículos y concordancia","Artículos y adjetivos","Avere: expresar edad y posesión","Familia","Profesiones","Edad y procedencia"], "Unit 2 must explain articles and adjective agreement before family and professions");
  const unitTwoChecks = [
    {title:"Artículos y concordancia", terms:["Artículos definidos","Artículos indefinidos","lo","masculino","gli","z, gn, ps o x","un’","femenino","il libro","i libri","lo studente","gli studenti","dei libri","degli amici","delle case"]},
    {title:"Artículos y adjetivos", terms:["ragazzo","ragazza","I ragazzi italiani.","Un ragazzo interessante.","Una ragazza interessante.","I ragazzi interessanti."]},
    {title:"Avere: expresar edad y posesión", terms:["Conjugación de avere en presente","Números básicos","io","ho","tu","hai","lui / lei","ha","noi","abbiamo","voi","avete","loro","hanno","Ho vent’anni.","Hai un fratello.","Abbiamo una casa."]},
    {title:"Familia", terms:["mio / mia","la madre","il padre","i genitori","Mia sorella è Anna.","Mia madre è Anna."]},
    {title:"Profesiones", terms:["il medico","la medica","lo studente","la studentessa","sin artículo","Sono insegnante.","Mio padre è medico.","Mia sorella è cuoca."]},
    {title:"Edad y procedencia", terms:["Quanti anni hai?","Di dove sei?","Ho vent’anni.","Vengo dal Cile.","essere di","venire da","del Cile","dal Cile","vengo","vieni","viene","veniamo","venite","vengono"]}
  ];
  for (let i=0;i<unitTwoChecks.length;i++) {
    await unitTwoTopics.nth(i).click();
    const check=unitTwoChecks[i];
    assert.equal(await page.locator("#theory-title").innerText(),check.title,"Unit 2 topic title should match its content");
    const body=page.locator("#theory-description");
    assert.equal(await body.locator(".theory-topic-content").count(),1,"every developed topic should use the shared content wrapper");
    assert.equal(await body.locator(".theory-topic-intro").count(),1,"every developed topic should begin with one concise introduction");
    const introText=(await body.locator(".theory-topic-intro").innerText()).replace(/\s+/g," ").trim();
    assert.ok(introText.length<=320,"Unit 2 introductions should remain concise and scannable");
    assert.equal(/\bA1\b/i.test(introText),false,"introductions should not contain curriculum-level commentary");
    await assertTheoryTypography(page, body);
    await assertExampleTableScheme(body);
    assert.ok(await body.locator(".theory-content-section").count()>0,"every developed topic should group its reference material into sections");
    assert.equal(await body.locator(".speak-button").count(),0,"Theory must not show Play or speaker buttons");
    const allTableCells=body.locator("table tbody td");
    if (await allTableCells.count()) {
      const tableBodySizes=await allTableCells.evaluateAll(cells=>cells.map(cell=>getComputedStyle(cell).fontSize));
      assert.ok(tableBodySizes.every(size=>size==="15px"),"all Unit 2 topic tables should use the same 15px mobile body text as Articles and Adjectives");
    }
    const bodyText=(await body.innerText()).replace(/\s+/g," ").trim();
    for (const term of check.terms) assert.ok(bodyText.includes(term), "Unit 2 content should include "+term);
    assert.equal(await body.locator(".theory-variant-separator").evaluateAll(nodes=>nodes.some(node=>node.textContent.includes("//"))),false,"Unit 2 variants must use a single slash separator");
    if (check.heading) {
      const heading=body.locator("h3").filter({hasText:check.heading}).first();
      assert.ok(await heading.locator("em").count()>0,"Italian headings should use bold italics without angle quotes");
      assert.ok((await heading.innerText()).includes(" ("),"Italian headings should include Spanish translations");
    }
    if(check.title==="Profesiones") {
      const feminineTable=body.locator("table.theory-vocabulary-table").first();
      const feminineTarget=feminineTable.locator("tbody tr").first().locator("td").nth(1).locator(".theory-target-word");
      assert.equal(await feminineTarget.innerText(),"la medica","the feminine profession form should be identified as Italian target text");
      assert.equal(await feminineTarget.getAttribute("role"),"button","the feminine form should be keyboard and touch accessible for TTS");
      assert.equal(await feminineTarget.getAttribute("aria-label"),"Escuchar la medica en italiano","the feminine form should announce its Italian pronunciation action");
      assert.equal(await feminineTarget.getAttribute("data-locale"),"it-IT","the feminine form should use the Italian voice");
      assert.equal(await feminineTarget.evaluate(el=>getComputedStyle(el).fontWeight),"750","Italian feminine profession form should remain bold against regular cell copy");
      await feminineTarget.click();
      assert.deepEqual(await page.evaluate(()=>window.__spoken.at(-1)),{text:"la medica",lang:"it-IT"},"tapping the feminine profession should pronounce exactly that form in Italian");
    }
    const tables=body.locator("table");
    assert.ok(await tables.count()>0,"each Unit 2 topic should contain a reference table");
    for (let tableIndex=0;tableIndex<await tables.count();tableIndex++) {      const table=tables.nth(tableIndex);
      const headers=(await table.locator("thead th").allInnerTexts()).map(v=>v.trim().toLowerCase());
      if(i===4 && tableIndex===0) assert.deepEqual(headers,["masculino","femenino","español"],"profession tables should distinguish masculine and feminine forms");
      else if(i===0) assert.deepEqual(headers,["singular","plural","sustantivo / regla"],"article tables should use the approved three-column scheme");
      else if(i===1 && tableIndex===0) assert.deepEqual(headers,["terminación","femenino","plural"],"adjective rule table should show endings, feminine and plural forms");
      else if(i===1 && tableIndex===1) assert.deepEqual(headers,["italiano","español"],"adjective vocabulary should use Italian and Spanish columns");
      else if(i===1 && tableIndex===2) assert.deepEqual(headers,["terminación","ejemplo"],"adjective examples should be organized by ending");
      else if(i===2 && tableIndex===0) assert.deepEqual(headers,["persona","avere"],"Avere conjugation should identify person and verb");
      else if(i===5 && tableIndex===0) assert.deepEqual(headers,["persona","venire"],"venire conjugation should be clarified before age and origin examples");
      else assert.deepEqual(headers,["italiano","español"],"bilingual tables should use consistent column headings");
      assert.equal(await table.locator("thead em").count(),0,"table headings must remain plain");
      const widths=await table.locator("thead th").evaluateAll(cells=>cells.map(cell=>cell.getBoundingClientRect().width));
      assert.ok(widths.every(width=>width>0),"table columns should have measurable widths");
    }
    if(i===5) assert.equal(await body.locator("table.theory-examples-table").count(),1,"Age and origin expressions should use the established examples-table format");
    if(i===0) {
      const articleLayout=await body.locator(".theory-topic-content").evaluate(el=>({gap:getComputedStyle(el).gap,margins:[...el.querySelectorAll("table")].map(table=>getComputedStyle(table).margin)}));
      assert.equal(articleLayout.gap,"8px","article topic should use compact, consistent spacing between table sections");
      assert.ok(articleLayout.margins.every(margin=>margin==="3.5px 0px 6px"),"article tables should retain the common 3.5px/6px outer margins");
      assert.equal(await body.locator(".theory-rule-list").count(),0,"article intro should not be a bullet list");
      assert.equal(await body.locator(".theory-slide-text").count(),2,"article topic should explain concordance and plural indefinite forms");
      assert.ok(!(await body.innerText()).includes("…"),"article rules should not end in an unexplained ellipsis");
    }
    if(i===1) {
      const adjectiveLayout=await body.locator(".theory-topic-content").evaluate(el=>({gap:getComputedStyle(el).gap,margins:[...el.querySelectorAll("table")].map(table=>getComputedStyle(table).margin)}));
      assert.equal(adjectiveLayout.gap,"8px","adjective topic should use compact, consistent spacing between table sections");
      assert.ok(adjectiveLayout.margins.every(margin=>margin==="3.5px 0px 6px"),"adjective tables should retain the common 3.5px/6px outer margins");
      assert.equal(await body.locator(".theory-slide-text").count(),1,"adjectives should retain one introductory paragraph");
      assert.equal(await body.locator(".theory-rule-list").count(),0,"adjective rules should use a simple table, not extended bullets");
      const rules=body.locator(".adjective-rules-table");
      assert.deepEqual((await rules.locator("tbody tr").allInnerTexts()).map(value=>value.replace(/\s+/g," ").trim()),["-o -a -i (masculino) / -e (femenino)","-e — -i (masculino y femenino)"],"adjective endings should map to feminine and plural forms");
      assert.equal(await rules.locator(".theory-target-tap[role=button]").count(),7,"each Italian adjective ending should be selectable for TTS");
      const vocabulary=body.locator(".adjective-vocabulary-table");
      assert.deepEqual((await vocabulary.locator("tbody tr").allInnerTexts()).map(value=>value.replace(/\s+/g," ").trim()),["bello bonito","buono bueno","grande grande","nuovo nuevo","piccolo pequeño","interessante interesante"],"frequent adjectives should appear with Spanish meanings before the examples");
      assert.equal(await vocabulary.locator(".theory-target-tap[role=button]").count(),6,"each vocabulary adjective should have its own tappable TTS control");
      const examples=body.locator(".adjective-examples-table");
      assert.deepEqual(await examples.locator("tbody tr td:first-child").allInnerTexts(),["-o","-a","-i","-e (m./f.)","-i (de -e)"],"examples should cover masculine/feminine and singular/plural agreement");
      assert.equal(await examples.locator(".theory-target-tap[role=button]").count(),12,"each Italian example phrase and ending should have its own tappable TTS control");
      const adjectiveTables=body.locator(".adjective-rules-table, .adjective-vocabulary-table, .adjective-examples-table");
      const dimensions=await adjectiveTables.evaluateAll(nodes=>nodes.map(node=>({width:Math.round(node.parentElement.clientWidth),fonts:[...node.querySelectorAll("tbody td")].map(cell=>getComputedStyle(cell).fontSize),wrap:[...node.querySelectorAll("th,td")].map(cell=>({overflow:getComputedStyle(cell).overflowWrap,word:getComputedStyle(cell).wordBreak,hyphens:getComputedStyle(cell).hyphens}))})));
      assert.ok(dimensions.every(item=>item.width===dimensions[0].width && item.fonts.every(font=>font==="15px")),"adjective tables should share the same width and readable, uniform 15px mobile body text");
      assert.ok(dimensions.every(item=>item.wrap.every(style=>style.overflow==="normal" && style.word==="normal" && style.hyphens==="none")),"table cells must never split words or hyphenate");
      assert.equal(await body.locator(".theory-slide-text").first().evaluate(el=>getComputedStyle(el).overflowWrap),"normal","explanatory paragraphs must not split words either");
      assert.ok((await examples.innerText()).includes("Un chico italiano.") && (await examples.innerText()).includes("Los chicos italianos.") && (await examples.innerText()).includes("Las chicas interesantes."),"examples should retain varied Spanish translations");
    }
    if(i===5) { assert.ok(!(await body.innerText()).includes("(formal)"),"translations should not contain parenthetical mini-explanations"); assert.ok((await body.innerText()).includes("Hai / sei") && (await body.innerText()).includes("ha / è"),"age and origin should distinguish informal and formal forms"); }
    await page.locator("#theory-back").click();
  }
  await unitRows.nth(2).click();
  const unitThreeTopics=page.locator("#theory-tree .theory-tree-topic");
  const unitThreeChecks=[
    {title:"Presente habitual",terms:["Terminaciones","-are","-ere","-ire","-o","-i","-iamo","-ate","-ete","-ite","-a","-e","-ano","-ono","parlare → io parlo","parlo","prendi","parliamo","dorme","Lavoro in ufficio.","in","ogni"]},
    {title:"Fare y andare: verbos frecuentes",displayTitle:"Fare y Andare (ir): verbos frecuentes",terms:["Conjugación en presente","faccio","fai","fa","facciamo","fate","fanno","vado","vai","va","andiamo","andate","vanno","Faccio colazione alle sette.","Vado al lavoro in autobus.","al","in","alle"]},
    {title:"Pasado (passato prossimo)",displayTitle:"Pasado (Passato prossimo (pretérito perfecto compuesto))",terms:["avere","essere","-ato","fatto","mangiare","mangiato","arrivare","arrivato","studiare","studiato","andare","andato","tornare","tornato","Sono arrivata a casa.","Ieri ho studiato italiano."]},
    {title:"Futuro simple",terms:["futuro semplice","Terminación","-ò","-ai","-à","-emo","-ete","-anno","parlare → io parlerò","parlerò","prenderai","sar-","Domani lavorerò in ufficio."]},
    {title:"Rutinas y lugares",terms:["svegliarsi","fare colazione","la casa","l’ufficio","Mi sveglio alle sette.","es reflexivo","preposiciones","al","nel"]},
    {title:"Rutinas diarias",terms:["Mi sveglio presto.","Faccio colazione e vado al lavoro.","La sera vado a letto."]},
  ];
  assert.deepEqual(await unitThreeTopics.locator(".theory-tree-topic-name").allInnerTexts(),unitThreeChecks.map(item=>item.title),"Unit 3 should explain present and irregular verbs before routine applications");  for(let i=0;i<unitThreeChecks.length;i++){
    await unitThreeTopics.nth(i).click();
    const check=unitThreeChecks[i];
    assert.equal(await page.locator("#theory-title").innerText(),check.displayTitle || check.title,"Unit 3 topic title should match its content");
    const body=page.locator("#theory-description");
    assert.equal(await body.locator(".theory-topic-content").count(),1,"Unit 3 should use the shared content wrapper");
    assert.equal(await body.locator(".theory-topic-intro").count(),1,"Unit 3 should include one concise introduction");
    const introText=(await body.locator(".theory-topic-intro").innerText()).replace(/\s+/g," ").trim();
    assert.ok(introText.length<=320,"Unit 3 introductions should remain concise and scannable");
    assert.equal(/\bA1\b/i.test(introText),false,"introductions should not contain curriculum-level commentary");
    await assertTheoryTypography(page, body);
    await assertExampleTableScheme(body);
    assert.ok(await body.locator(".theory-content-section").count()>0,"Unit 3 should group its reference content into sections");
    assert.ok(await body.locator("table").count()>0,"each Unit 3 topic should include a reference table");
    assert.equal(await body.locator(".speak-button").count(),0,"no Play or speaker buttons should appear in Unit 3");
    const content=(await body.innerText()).replace(/\s+/g," ");
    const examplesTables=body.locator("table.theory-examples-table");
    assert.ok(await examplesTables.count()<=1,"each topic should consolidate its examples into one bilingual table");
    const exampleHeadings=(await body.locator("h3").allInnerTexts()).map(value=>value.trim());
    assert.equal(exampleHeadings.some(value=>/^Ejemplos de\b/i.test(value)),false,"example sections should use the concise title Ejemplos");
    if(await examplesTables.count()>0) assert.ok(exampleHeadings.includes("Ejemplos"),"a topic with an examples table should label its section Ejemplos");

    if(check.title==="La hora") {
      const hourExamples=body.locator("table.theory-examples-table");
      assert.equal(await body.locator("table").count(),1,"La hora should consolidate the reference and contextual examples into one table");
      assert.equal(await hourExamples.count(),1,"La hora should use the established examples-table format");
      assert.equal(await hourExamples.locator("tbody tr").count(),10,"La hora should combine five basic time expressions and five contextual examples");
      assert.deepEqual((await hourExamples.locator("thead th").allInnerTexts()).map(value=>value.trim().toLowerCase()),["italiano","español"],"La hora should use the standard bilingual example headings");
    }
    if(check.title==="Presente habitual") {
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="por-defecto"]').click();
      assert.equal(await page.locator("body").getAttribute("data-color-theme"),"por-defecto","ending-cell color checks should run under Por defecto");
      const presentTable=body.locator("table.theory-present-endings-table");
      assert.equal(await presentTable.count(),1,"present habitual should show one grouped endings table");
      const headerRows=presentTable.locator("thead tr");
      assert.equal(await headerRows.count(),2,"the endings table should use a grouped two-row header");
      assert.equal(await headerRows.nth(0).locator("th").count(),2,"the first header row should contain Pronombre and the merged Terminaciones heading");
      assert.equal(await headerRows.nth(0).locator("th").nth(0).getAttribute("rowspan"),"2","Pronombre should span both header rows");
      assert.equal(await headerRows.nth(0).locator("th").nth(1).getAttribute("colspan"),"3","Terminaciones should span -are, -ere and -ire");
      assert.deepEqual((await headerRows.nth(1).locator("th").allInnerTexts()).map(value=>value.trim().toLowerCase()),["-are","-ere","-ire"],"the second header row should identify each conjugation");
      const endingRows=presentTable.locator("tbody tr");
      assert.equal(await endingRows.count(),6,"the grouped table should contain the six grammatical persons");
      const spans=await endingRows.evaluateAll(rows=>rows.map(row=>[...row.cells].slice(1).map(cell=>cell.colSpan)));
      assert.deepEqual(spans,[[3],[3],[1,2],[3],[1,1,1],[1,2]],"identical endings should use real merged cells");
      assert.equal(await presentTable.locator(".theory-ending-separator").count(),6,"Option A should separate distinct conjugation columns without splitting merged shared endings");
      const separatorMetrics=await presentTable.locator(".theory-ending-separator").first().evaluate(el=>({width:getComputedStyle(el).borderLeftWidth,style:getComputedStyle(el).borderLeftStyle,color:getComputedStyle(el).borderLeftColor,shadow:getComputedStyle(el).boxShadow}));
      assert.equal(separatorMetrics.width,"1px","present endings separators should be a single fine line");
       assert.equal(separatorMetrics.shadow,"none","present endings separators should not have a second shaded inset line");
      assert.equal(separatorMetrics.style,"solid","present endings separators should render as solid cell borders");
      assert.notEqual(separatorMetrics.color,"rgba(0, 0, 0, 0)","present endings separators should have a visible color");
      const endingBackgrounds=await presentTable.locator("tbody td:not(:first-child)").evaluateAll(cells=>[...new Set(cells.map(cell=>getComputedStyle(cell).backgroundColor))]);
      assert.equal(endingBackgrounds.length,1,"all present-tense ending cells should share one background");
      assert.deepEqual(endingBackgrounds,["rgb(234, 242, 250)"],"present-tense ending content cells should use the light-blue default palette");
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="verde"]').click();
      assert.equal(await page.locator("body").getAttribute("data-color-theme"),"verde","green palette should remain selectable from detail");
      const greenPresentHeader=await presentTable.locator("thead th").first().evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color,image:getComputedStyle(el).backgroundImage}));
      assert.deepEqual(greenPresentHeader,{background:"rgb(168, 206, 196)",color:"rgb(23, 75, 69)",image:"none"},"present table header should use the darker green hierarchy");
      const greenPresentCells=await presentTable.locator("tbody td:not(:first-child)").evaluateAll(cells=>[...new Set(cells.map(el=>getComputedStyle(el).backgroundColor))]);
      assert.deepEqual(greenPresentCells,["rgb(220, 236, 231)"],"present endings should use the green emphasis surface");
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="por-defecto"]').click();
      const presentHeader=await presentTable.locator("thead th").first().evaluate(el=>({size:getComputedStyle(el).fontSize,weight:getComputedStyle(el).fontWeight,spacing:getComputedStyle(el).letterSpacing,transform:getComputedStyle(el).textTransform}));
      const commonHeader=await body.locator("table.theory-pronoun-table:not(.theory-present-endings-table) thead th").first().evaluate(el=>({size:getComputedStyle(el).fontSize,weight:getComputedStyle(el).fontWeight,spacing:getComputedStyle(el).letterSpacing,transform:getComputedStyle(el).textTransform}));
      assert.deepEqual(presentHeader,commonHeader,"present header typography should match the other tables");
      const separatorStyle=await presentTable.locator(".theory-ending-separator").first().evaluate(el=>getComputedStyle(el).borderLeftWidth);
      assert.equal(separatorStyle,"1px","Option A should use a single fine vertical separator");

      assert.equal(await presentTable.locator("tbody tr td:first-child .theory-target-tap").count(),7,"all person labels, including both forms of lui/lei, should remain individually pronounceable");
      const applied=body.locator("table.theory-examples-table");
      assert.equal(await applied.count(),1,"all present-tense examples should use one established Italian/Spanish table");
      assert.equal(await applied.locator("tbody tr").count(),9,"the present examples table should combine conjugation and routine examples");
      assert.deepEqual((await applied.locator("thead th").allInnerTexts()).map(value=>value.trim().toLowerCase()),["italiano","español"],"applied examples should preserve the standard bilingual table headings");
      assert.ok((await applied.innerText()).replace(/\s+/g," ").includes("parlare → io parlo"),"examples should demonstrate infinitive-to-conjugated-form application");
      assert.equal(await applied.locator(".theory-target-tap").count(),16,"each Italian example fragment should remain independently pronounceable across all nine rows");
      assert.ok((await body.locator(".theory-topic-intro").innerText()).includes("-isc-"),"the -ire -isc- variant should be explained in the introductory paragraph");
       assert.equal(await body.locator(".theory-conjugation-note").count(),0,"the present-tense explanation should not remain in a special footnote callout");
    }
    if(check.title==="Avere: expresar edad y posesión") {
      const conjugation=body.locator("table.theory-verb-conjugation-table");
      assert.equal(await conjugation.count(),1,"Avere should have a dedicated present-tense conjugation table");
      assert.deepEqual(await conjugation.locator("tbody tr").evaluateAll(rows=>rows.map(row=>row.cells[1].innerText.trim())),["ho","hai","ha","ha","abbiamo","avete","hanno"],"Avere conjugation should include informal and formal third person");
      assert.ok(content.includes("passato prossimo"),"Avere should be cross-referenced as an auxiliary in the past tense");
      assert.equal(await examplesTables.count(),1,"Avere examples should be presented in one table");
      assert.equal((await body.locator("h3").allInnerTexts()).some(value=>value.trim()==="Ejemplos"),true,"Avere examples should use the title Ejemplos");
      const avereBodySizes=await conjugation.locator("tbody td, tbody td *").evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).fontSize));
      assert.ok(avereBodySizes.length>0 && avereBodySizes.every(size=>size==="15px"),"Avere conjugation table body should use the same 15px size as Articles and Adjectives");
    }
    if(check.title==="Fare y andare: verbos frecuentes") {
      const conjugation=body.locator("table.theory-verb-conjugation-table");
      assert.equal(await conjugation.count(),1,"Fare and andare should share a dedicated conjugation comparison table");
      assert.deepEqual(await conjugation.locator("tbody tr").evaluateAll(rows=>rows.map(row=>[row.cells[1].innerText.trim(),row.cells[2].innerText.trim()])),[["faccio","vado"],["fai","vai"],["fa","va"],["fa","va"],["facciamo","andiamo"],["fate","andate"],["fanno","vanno"]],"Fare and andare conjugations should include the formal Lei forms");
    }
    if(check.title==="Artículos y adjetivos") {
      const paragraphSizes=await body.locator(".theory-topic-intro, .theory-content-section > p").evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).fontSize));
      const tableTextSizes=await body.locator("table tbody td, table tbody td *").evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).fontSize));
      assert.ok(paragraphSizes.length>0 && paragraphSizes.every(size=>size==="15px"),"Articles and Adjectives paragraphs should use the defined 15px body size");
      assert.ok(tableTextSizes.length>0 && tableTextSizes.every(size=>size==="15px"),"Articles and Adjectives table text and nested content should match paragraphs at 15px");
      assert.equal(new Set([...paragraphSizes,...tableTextSizes]).size,1,"Articles and Adjectives prose and table content should share one text size");
    }
    if(check.title==="Futuro simple") {
      const futureTable=body.locator("table.theory-future-table");
      assert.equal(await futureTable.count(),1,"future topic should expose one concise endings table");
      assert.equal(await futureTable.locator("thead th").count(),2,"future endings should use one shared termination column because all three conjugations use the same endings");
      assert.deepEqual((await futureTable.locator("thead th").allInnerTexts()).map(value=>value.trim().toLowerCase()),["pronombre","terminación"],"future table should identify pronoun and shared ending");
      assert.equal(await futureTable.locator("tbody tr").count(),6,"future table should contain the six grammatical persons");
      assert.deepEqual(await futureTable.locator("tbody tr").evaluateAll(rows=>rows.map(row=>row.cells[1].innerText.trim())),["-ò","-ai","-à","-emo","-ete","-anno"],"future endings should be listed once per person");
      assert.deepEqual(await futureTable.locator("tbody td:last-child").evaluateAll(cells=>[...new Set(cells.map(cell=>getComputedStyle(cell).backgroundColor))]),["rgb(234, 242, 250)"],"future ending content cells should use the light-blue default palette");
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="verde"]').click();
      const greenFutureHeader=await futureTable.locator("thead th").first().evaluate(el=>({background:getComputedStyle(el).backgroundColor,color:getComputedStyle(el).color,image:getComputedStyle(el).backgroundImage}));
      assert.deepEqual(greenFutureHeader,{background:"rgb(168, 206, 196)",color:"rgb(23, 75, 69)",image:"none"},"future table header should use the darker green hierarchy");
      assert.deepEqual(await futureTable.locator("tbody td:last-child").evaluateAll(cells=>[...new Set(cells.map(cell=>getComputedStyle(cell).backgroundColor))]),["rgb(220, 236, 231)"],"future endings should use the green emphasis surface");
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="por-defecto"]').click();
      const futureExamples=body.locator("table.theory-examples-table");
      const defaultExampleRowColors=await futureExamples.locator("tbody tr").evaluateAll(rows=>rows.map(row=>getComputedStyle(row.cells[0]).backgroundColor));
      assert.deepEqual([...new Set(defaultExampleRowColors.filter((_,index)=>index%2===1))],["rgb(226, 236, 246)"],"default palette example alternate rows should be visibly blue against the page background");
      assert.deepEqual([...new Set(defaultExampleRowColors.filter((_,index)=>index%2===0))],["rgb(255, 255, 255)"],"default palette example base rows should remain white");
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="verde"]').click();
      const greenExampleRowColors=await futureExamples.locator("tbody tr").evaluateAll(rows=>rows.map(row=>getComputedStyle(row.cells[0]).backgroundColor));
      assert.deepEqual([...new Set(greenExampleRowColors.filter((_,index)=>index%2===1))],["rgb(220, 236, 231)"],"green palette example alternate rows should be visibly green against the page background");
      assert.deepEqual([...new Set(greenExampleRowColors.filter((_,index)=>index%2===0))],["rgb(255, 255, 255)"],"green palette example base rows should remain white");
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="por-defecto"]').click();
      assert.equal(await futureExamples.count(),1,"all future examples should use one established Italian/Spanish table");
      assert.equal(await futureExamples.locator("tbody tr").count(),9,"the future table should combine conjugation and contextual examples");
      assert.deepEqual((await futureExamples.locator("thead th").allInnerTexts()).map(value=>value.trim().toLowerCase()),["italiano","español"],"future examples should preserve the standard bilingual table headings");
      assert.ok((await futureExamples.innerText()).replace(/\s+/g," ").includes("parlare → io parlerò"),"future examples should show the infinitive-to-conjugated-form transformation");
      assert.equal(await futureExamples.locator(".theory-target-tap").count(),16,"each future example fragment should remain independently pronounceable across all nine rows");
      const futureIntro=(await body.locator(".theory-topic-intro").innerText()).replace(/\s+/g," ");
      assert.ok(futureIntro.includes("parlare → parler-"),"future stem formation should be explained in the introductory paragraph");
      assert.equal(futureIntro.includes("En A1"),false,"the future introduction should not contain curriculum-level commentary");
      assert.ok(futureIntro.length<280,"the future introduction should stay focused on meaning and formation");
       assert.equal(await body.locator(".theory-conjugation-note").count(),0,"the future explanation should not remain in a special footnote callout");
      const futureMetrics=await futureTable.evaluate(table=>({
        layout:getComputedStyle(table).tableLayout,
        width:table.getBoundingClientRect().width,
        parentWidth:table.parentElement.parentElement.getBoundingClientRect().width,
        scrollerWidth:table.parentElement.clientWidth,
        scrollerScrollWidth:table.parentElement.scrollWidth,
        minWidth:getComputedStyle(table).minWidth,
        columns:[...table.querySelectorAll("thead th")].map(cell=>cell.getBoundingClientRect().width),
        overflow:table.parentElement.scrollWidth>table.parentElement.clientWidth+1
      }));
      assert.equal(futureMetrics.layout,"auto","future columns should size proportionally to their content");
      assert.ok(futureMetrics.scrollerWidth<=futureMetrics.parentWidth+1,"future table scroller must stay within the fixed content column");
      assert.equal(futureMetrics.minWidth,"min-content","future table may exceed the viewport only when intrinsic unbreakable-word widths require it");
      assert.ok(futureMetrics.width<=futureMetrics.scrollerWidth+1 || futureMetrics.scrollerScrollWidth>futureMetrics.scrollerWidth+1,"future table should fit normally and overflow only when its min-content width requires scrolling");
      assert.ok(futureMetrics.columns[0]<futureMetrics.columns[1],"future pronoun column should remain narrower than the shared ending column");
      const headerCells=await futureTable.locator("thead th").evaluateAll(cells=>cells.map(cell=>({
        text:cell.innerText.trim(),
        width:cell.getBoundingClientRect().width,
        scrollWidth:cell.scrollWidth,
        clientWidth:cell.clientWidth,
        overflowWrap:getComputedStyle(cell).overflowWrap,
        wordBreak:getComputedStyle(cell).wordBreak
      })));
      assert.ok(headerCells.every(cell=>cell.width>0 && cell.scrollWidth<=cell.clientWidth+1),"future table headings must remain fully visible without clipped text");
      assert.ok(headerCells.every(cell=>cell.overflowWrap==="normal" && cell.wordBreak==="normal"),"future headings must never split words; the table itself may scroll horizontally");
      const readingArea=page.locator("#screen-theory .theory-detail-inline .theory-slide-content");
      const geometry=await readingArea.evaluate(area=>{
        const last=area.querySelector("#theory-description").lastElementChild;
        const detail=area.closest(".theory-detail-inline");
        const footer=document.querySelector("#screen-theory .theory-slide-footer");
        return {
          maxHeight:getComputedStyle(area).maxHeight,
          overflow:getComputedStyle(area).overflowY,
          detailPaddingBottom:getComputedStyle(detail).paddingBottom,
          lastBottom:last.getBoundingClientRect().bottom,
          detailBottom:detail.getBoundingClientRect().bottom,
          footerTop:footer.getBoundingClientRect().top
        };
      });
      assert.equal(geometry.maxHeight,"none","lesson content must not be clipped by a guessed viewport max-height");
      assert.equal(geometry.overflow,"visible","the lesson should remain in normal document flow");
      assert.ok(parseFloat(geometry.detailPaddingBottom)>=45 && parseFloat(geometry.detailPaddingBottom)<=50,"lesson detail should reserve a compact 45px trailing gap, plus any device safe-area inset");
      const pastTables=body.locator("table.theory-past-table");
      const pastHeaders=await pastTables.locator("thead th").evaluateAll(cells=>cells.map(cell=>({text:cell.innerText.trim(),scrollWidth:cell.scrollWidth,clientWidth:cell.clientWidth})));
      assert.ok(pastHeaders.every(cell=>cell.text.length>0 && cell.scrollWidth<=cell.clientWidth+1),"Past table headings must not be clipped");
      await page.locator("#appearance-toggle-detail").click();
      await page.locator('[data-color-theme-choice="verde"]').click();

    }
    if(check.title==="Pasado (passato prossimo)") {
      const pastTables=body.locator("table.theory-past-table");
      assert.equal(await pastTables.count(),3,"past topic should retain its participle formation, frequent participles and auxiliary/example tables");
      assert.deepEqual(await pastTables.evaluateAll(tables=>tables.map(table=>getComputedStyle(table).tableLayout)),["auto","auto","auto"],"all Passato prossimo tables should distribute columns automatically from intrinsic content needs");
      const pastIntro=(await body.locator(".theory-topic-intro").innerText()).replace(/\s+/g," ");
      assert.ok(["avere","essere","transitivos","movimiento"].every(term=>pastIntro.toLocaleLowerCase().includes(term)),"the introduction should explain when to use avere and essere");
      const auxiliaryExamples=body.locator("table.theory-past-auxiliary-table");
      assert.equal(await auxiliaryExamples.count(),1,"the auxiliary table should be moved into the examples section");
      assert.equal(await auxiliaryExamples.locator("tbody tr").count(),5,"the examples table should combine both auxiliary demonstrations with three contextual examples");
      assert.deepEqual((await auxiliaryExamples.locator("thead th").allInnerTexts()).map(value=>value.trim().toLowerCase()),["italiano","español"],"the past examples table should use only the standard Italian and Spanish columns");
      assert.equal(await auxiliaryExamples.locator("thead th").count(),2,"the auxiliary examples table should not include a redundant usage column");
      assert.equal(await body.locator("table.theory-examples-table").count(),1,"Passato prossimo should have one consolidated examples table");
      assert.ok(await pastTables.evaluateAll(tables=>tables.every(table=>table.parentElement.classList.contains("theory-table-scroll") && table.parentElement.scrollWidth>=table.scrollWidth-1)),"past tables must expose their complete intrinsic width through an independent horizontal scroller");
      const pastColumnWidths=await pastTables.evaluateAll(tables=>tables.map(table=>[...table.querySelectorAll("thead th")].map(cell=>cell.getBoundingClientRect().width)));
      assert.ok(pastColumnWidths[0][2]>pastColumnWidths[0][0] && pastColumnWidths[0][2]>pastColumnWidths[0][1],"past formation table should give the longer example column more width");
      assert.ok(pastColumnWidths[1].every(width=>width>0),"past participle columns should retain measurable intrinsic widths");
      assert.equal(pastColumnWidths[2].length,2,"the consolidated past examples table should contain exactly two language columns");
      assert.ok(pastColumnWidths[2].every(width=>width>0),"both past example language columns should retain measurable widths");
      const participleExample=body.locator(".theory-reference-table tbody tr").first().locator("td").nth(2);
      assert.equal(await participleExample.locator(".theory-target-tap").count(),2,"infinitive and participle separated by an arrow should be independently pronounceable");
      assert.equal(await participleExample.locator(".theory-variant-separator").first().getAttribute("data-separator"),"→","the original arrow separator should remain visible");
    }
    for(const term of check.terms) assert.ok(content.toLocaleLowerCase().includes(term.toLocaleLowerCase()),"Unit 3 content should include "+term+" in "+check.title);
    assert.equal(await body.locator(".theory-variant-separator").evaluateAll(nodes=>nodes.some(node=>node.textContent.includes("//"))),false,"Unit 3 variants must use a single slash separator");
    const targets=body.locator(".theory-target-tap[role=button]");
    assert.ok(await targets.count()>0,"Italian reference terms should be individually tappable");
    assert.ok(await targets.evaluateAll(nodes=>nodes.every(node=>node.dataset.locale==="it-IT")),"all pronunciation targets must use Italian voice locale");
    await page.locator("#theory-back").click();
  }
  // Unit 5 now has complete travel/orientation content and prerequisite links.
  await unitRows.nth(4).click();
  const pendingUnitTopics=page.locator("#theory-tree .theory-tree-topic");
  assert.equal(await pendingUnitTopics.count(),5,"Unit 5 should contain five topics after the balanced redistribution");
  assert.deepEqual(await pendingUnitTopics.locator(".theory-tree-topic-name").allInnerTexts(),["Países e idiomas","Ciudad y transporte","Preposiciones de lugar","Ubicación e indicaciones","Ayuda y necesidades"],"Unit 5 topics should match travel and orientation");
  await pendingUnitTopics.first().click();
  const countriesBody=page.locator("#theory-description");
  assert.ok((await countriesBody.innerText()).includes("(Italia)") && (await countriesBody.innerText()).includes("italiano"),"Countries and languages should retain its developed bilingual content in Unit 5");
  assert.equal(await countriesBody.locator(".theory-topic-content").count(),1,"the moved Countries and languages topic should retain the shared lesson wrapper");
  assert.deepEqual((await countriesBody.locator("table thead th").allInnerTexts()).map(v=>v.trim().toLowerCase()),["país","gentilicio","idioma"],"the moved country table should retain its three semantic columns");
  const body=countriesBody;
  {
      const countryTable=body.locator("table.country-language-table");
      assert.equal(await countryTable.count(),1,"country-language table should use the balanced layout");
      const headerWidths=await countryTable.locator("thead th").evaluateAll(cells=>cells.map(cell=>cell.getBoundingClientRect().width));
      assert.equal(await countryTable.evaluate(el=>getComputedStyle(el).tableLayout),"auto","country-language columns should size themselves from the actual content");
      assert.ok(headerWidths.every(width=>width>0),"country-language columns should retain measurable widths");
      const tableMetrics=await countryTable.evaluate(el=>({right:el.parentElement.getBoundingClientRect().right,parentRight:el.parentElement.parentElement.getBoundingClientRect().right,cells:[...el.querySelectorAll("tbody tr:first-child td")].map(td=>({scrollWidth:td.scrollWidth,clientWidth:td.clientWidth}))}));
      assert.ok(tableMetrics.right<=tableMetrics.parentRight+1,"country table must stay within its content container");
      assert.ok(tableMetrics.cells.every(cell=>cell.scrollWidth<=cell.clientWidth+1),"country table text must wrap without overflowing its cells");
      assert.ok(Math.max(...headerWidths)-Math.min(...headerWidths)>2,"column widths should adapt to content rather than be identical");
      const countryRows=countryTable.locator("tbody tr");
      for(let rowIndex=0;rowIndex<await countryRows.count();rowIndex++) {
        const cellHeights=await countryRows.nth(rowIndex).locator("td").evaluateAll(cells=>cells.map(cell=>cell.getBoundingClientRect().height));
        assert.ok(Math.max(...cellHeights)-Math.min(...cellHeights)<2,"cells in each country row should have uniform heights");
      }
      assert.equal(await countryTable.locator(".speak-button").count(),0,"country-language table should not display Play buttons");
      const firstRow=countryRows.first();
      assert.equal(await firstRow.locator("td").count(),3,"country, demonym and language must have separate columns");
      assert.ok((await firstRow.locator("td").first().innerText()).includes("(Italia)"),"country cell should keep Spanish translation in parentheses");
      for(let cellIndex=1;cellIndex<3;cellIndex++) {
        assert.equal(await countryRows.locator("td").nth(cellIndex).locator(".theory-translation").count(),0,"parenthetical Spanish translations belong only in the first column");
      }
      const countryTargets=firstRow.locator("td").first().locator(".theory-target-tap[role=button]");
      assert.equal(await countryTargets.count(),1,"Italian country name should remain individually tappable for pronunciation");
      const demonymTargets=firstRow.locator("td").nth(1).locator(".theory-target-tap[role=button]");
      assert.equal(await demonymTargets.count(),2,"slash-separated demonym forms should have independent pronunciation targets");
      assert.equal(await firstRow.locator("td").nth(1).locator(".theory-variant-separator").first().getAttribute("data-separator"),"/","the original slash separator should remain visible between separately pronounceable forms");
      for(let cellIndex=1;cellIndex<3;cellIndex++) assert.ok(await firstRow.locator("td").nth(cellIndex).locator(".theory-target-tap[role=button]").count()>0,"Italian demonym/language forms should remain individually tappable for pronunciation");
      assert.equal(await body.locator(".theory-topic-intro").count(),1,"country topic should use the shared introduction block");
  }
  await page.locator("#theory-back").click();
  const unitFiveChecks=[
    {title:"Ciudad y transporte",terms:["la stazione","l’autobus","il treno"]},
    {title:"Preposiciones de lugar",terms:["davanti a","accanto a","preposiciones articuladas","sul"]},
    {title:"Ubicación e indicaciones",terms:["Dov’è la stazione?","vai dritto","gira a destra","imperativo"]},
    {title:"Ayuda y necesidades",terms:["Puoi aiutarmi","Può aiutarmi","possiamo","ho bisogno di"]}
  ];
  for(let topicIndex=1;topicIndex<await pendingUnitTopics.count();topicIndex++){
    const expected=unitFiveChecks[topicIndex-1];
    await pendingUnitTopics.nth(topicIndex).click();
    const content=page.locator("#theory-description");
    const text=await content.innerText();
    assert.ok((await page.locator("#theory-title").innerText()).includes(expected.title),"Unit 5 topic title must be preserved");
    for(const term of expected.terms) assert.ok(text.toLocaleLowerCase().includes(term.toLocaleLowerCase()),"Unit 5 content should include "+term+" in "+expected.title);
    assert.equal(await content.locator(".theory-topic-intro").count(),1,"each developed topic should have one concise introduction");
    assert.ok(await content.locator("table").count()>0,"each completed Unit 5 topic should include a useful reference table");
    const targets=content.locator(".theory-target-tap[role=button]");
    assert.ok(await targets.count()>0,"all new Unit 5 topics must expose selectable Italian TTS targets");
    assert.ok(await targets.evaluateAll(nodes=>nodes.every(node=>node.dataset.locale==="it-IT")),"all Unit 5 TTS targets must use Italian locale");
    await page.locator("#theory-back").click();
  }
  const prepositionTopic=page.locator("#theory-tree .theory-tree-topic").nth(2);
  await prepositionTopic.click();
  const crossUnitReference=page.locator("#theory-description .theory-topic-reference-link").filter({hasText:"Presente habitual"});
  assert.equal(await crossUnitReference.count(),1,"location prepositions should link to the earlier basic in-preposition topic");
  await crossUnitReference.click();
  assert.ok((await page.locator("#theory-title").innerText()).includes("Presente habitual"),"cross-unit reference should open its source topic");
  await page.locator("#theory-back").click();
  assert.equal(await page.locator("#theory-tree .theory-tree-unit.is-expanded .theory-unit-row").getAttribute("data-unit-index"),"2","returning from a cross-unit reference should expand the referenced unit");
  await unitRows.nth(1).click();
  const familyTopic=page.locator("#theory-tree .theory-tree-topic").nth(3);
  await familyTopic.click();
  const prerequisiteLinks=page.locator("#theory-description .theory-topic-reference-link");
  assert.ok(await prerequisiteLinks.count()>=2,"topics should link back to previously taught prerequisite concepts");
  assert.ok((await prerequisiteLinks.allInnerTexts()).includes("Artículos y concordancia"),"family topic should link to article agreement");
  await prerequisiteLinks.filter({hasText:"Artículos y concordancia"}).click();
  assert.ok((await page.locator("#theory-title").innerText()).includes("Artículos y concordancia"),"selecting a prerequisite link should open its source topic");
  await page.locator("#theory-back").click();
  const topicButton = page.locator("#theory-tree .theory-tree-topic").nth(3); // Family is the first vocabulary topic after prerequisite grammar.
  await topicButton.click();
  const lessonScroller=page.locator("#theory-detail .theory-slide-content");
  assert.ok(parseFloat(await lessonScroller.evaluate(el=>getComputedStyle(el).paddingBottom))>=16 && parseFloat(await lessonScroller.evaluate(el=>getComputedStyle(el).paddingBottom))<=20,"lesson content should retain only its compact 18px inner padding");
  assert.equal(await page.locator("#theory-detail").isVisible(), true, "Theory topic detail should open");
  assert.equal(await page.locator("#theory-level-list").isVisible(), false, "detail should replace the dropdown stack in-flow");
  assert.equal(await page.locator("#theory-detail").evaluate(el => getComputedStyle(el).position), "static", "detail should not be fullscreen/fixed");
  assert.ok((await page.locator("#theory-title").innerText()).length > 0, "Theory detail should contain a title");
  const categoryHeading = (await page.locator("#theory-category").textContent()).trim();
  assert.ok(["Gramática","Vocabulario","Expresiones"].some(label => categoryHeading.includes(label)), "category label should remain readable next to its new line icon");
  assert.equal(await page.locator("#theory-tree .theory-tree-unit.is-expanded .theory-unit-row").evaluate(el => getComputedStyle(el).backgroundColor), "rgb(220, 236, 231)", "expanded unit cells should use the alternate active color");
  assert.equal(await page.locator("#theory-tree .theory-unit-number").first().evaluate(el => getComputedStyle(el).color), "rgb(36, 95, 89)", "unit numbering should use the dark green hierarchy color");
  assert.equal(await page.locator("#theory-tree .theory-unit-name").first().evaluate(el => getComputedStyle(el).color), "rgb(57, 135, 122)", "unit title should use the alternate topic color");
  assert.equal(await page.locator("#theory-tree .theory-unit-number").first().getAttribute("style"), "color:var(--unit-number-color,#263e59)!important;-webkit-text-fill-color:var(--unit-number-color,#263e59)", "unit numbering must use a theme-aware color token");
  assert.equal(await page.locator("#theory-tree .theory-unit-name").first().getAttribute("style"), "color:var(--unit-name-color,#315b85)!important;-webkit-text-fill-color:var(--unit-name-color,#315b85)", "unit name must use a theme-aware color token");
  assert.equal(await page.locator("#theory-tree .theory-unit-name").first().evaluate(el => getComputedStyle(el).color), "rgb(57, 135, 122)", "unit titles should use the alternate topic color");
  assert.equal(await page.locator("#theory-tree").evaluate(el => getComputedStyle(el).rowGap), "0px", "unit list should not add extra row gaps");
  assert.equal(await page.locator("#theory-tree .theory-tree-unit").first().evaluate(el => getComputedStyle(el).marginBottom), "2px", "spacing between units should be compact");
  // Content-specific assertions above cover Unit 1; category navigation is tested in its dedicated flow.
  assert.equal(await page.locator("#theory-breadcrumb").innerText(), "Nivel A1 > Unidad 2 · Datos personales y entorno", "breadcrumb should identify the expanded unit");
   assert.equal(await page.locator(".theory-detail-topbar #theory-back").count(), 1, "back arrow should sit in the left slot of the top row");
   assert.equal(await page.locator(".theory-detail-topbar .section-detail-title").innerText(), "Teoría", "detail header should identify the section");
   assert.equal(await page.locator(".theory-detail-topbar #theory-audio-settings-toggle").count(), 1, "detail header should include audio control");
    assert.equal(await page.locator(".theory-detail-topbar #appearance-toggle-detail").count(), 1, "detail header should place the palette icon before audio");
    const paletteAudioPositions=await page.locator(".theory-detail-topbar").evaluate(el=>{const palette=el.querySelector("#appearance-toggle-detail").getBoundingClientRect();const audio=el.querySelector("#theory-audio-settings-toggle").getBoundingClientRect();return {paletteRight:palette.right,audioLeft:audio.left,paletteTop:palette.top,audioTop:audio.top};});
    assert.ok(paletteAudioPositions.paletteRight<=paletteAudioPositions.audioLeft && Math.abs(paletteAudioPositions.paletteTop-paletteAudioPositions.audioTop)<2,"palette icon should be visibly positioned immediately to the left of audio without overlap");
    const detailHeaderGeometry=await page.locator(".theory-detail-topbar").evaluate(el=>{const rect=el.getBoundingClientRect();const title=el.querySelector(".section-detail-title").getBoundingClientRect();const palette=el.querySelector("#appearance-toggle-detail").getBoundingClientRect();const audio=el.querySelector("#theory-audio-settings-toggle").getBoundingClientRect();return {headerHeight:rect.height,titleCenter: title.left+title.width/2,viewportCenter:document.documentElement.clientWidth/2,paletteCenterY:palette.top+palette.height/2,audioCenterY:audio.top+audio.height/2,headerCenterY:rect.top+rect.height/2};});
    assert.equal(detailHeaderGeometry.headerHeight,48,"detail header must retain a fixed 48px height");
    assert.ok(Math.abs(detailHeaderGeometry.titleCenter-detailHeaderGeometry.viewportCenter)<1,"section title must remain centered on the viewport when entering a topic");
    assert.ok(Math.abs(detailHeaderGeometry.paletteCenterY-detailHeaderGeometry.headerCenterY)<1 && Math.abs(detailHeaderGeometry.audioCenterY-detailHeaderGeometry.headerCenterY)<1,"palette and audio controls must remain vertically centered in the fixed header");
    assert.equal(await page.locator("#appearance-toggle-detail").isVisible(), true, "palette icon should remain available in topic detail");
    await page.locator("#appearance-toggle-detail").click();
    assert.equal(await page.locator("#color-theme-picker").isVisible(), true, "palette icon should open the color chooser");
    await page.locator('[data-color-theme-choice="por-defecto"]').click();
    assert.equal(await page.locator("body").getAttribute("data-color-theme"), "por-defecto", "color chooser should switch to Por defecto");
    const blueHeaderCells=page.locator("#theory-description table thead th");
    const blueHeaderStyles=await blueHeaderCells.evaluateAll(cells=>cells.map(el=>({background:getComputedStyle(el).backgroundColor,image:getComputedStyle(el).backgroundImage,color:getComputedStyle(el).color})));
    assert.ok(blueHeaderStyles.length>0 && blueHeaderStyles.every(style=>style.background==="rgb(169, 199, 229)" && style.image==="none" && style.color==="rgb(18, 54, 90)"),"Por defecto table headers must use one solid blue fill and darker blue text, without gradients");
    await page.locator("#appearance-toggle-detail").click();
    await page.locator('[data-color-theme-choice="verde"]').click();
    assert.equal(await page.locator("body").getAttribute("data-color-theme"), "verde", "color chooser should activate green palette");
    assert.equal(await page.locator("#appearance-toggle").count(),1,"global header should also expose the palette icon");
   assert.equal(await page.locator(".theory-detail-topbar #theory-breadcrumb").count(), 0, "hierarchy breadcrumb should not occupy the detail header");
   assert.ok(await page.locator("#theory-category").evaluate(el => el.parentElement.classList.contains("theory-topic-heading")), "category and title should align left in their own block");
  assert.ok(await page.locator("#theory-counter").evaluate(el => el.parentElement.classList.contains("theory-route-row")), "topic counter should share the route row");
  assert.equal(await page.locator(".theory-route-row #theory-counter").count(), 1, "counter should appear exactly once at the right of the route");
  assert.equal(await page.locator(".theory-topic-title-row #theory-counter").count(), 0, "counter should no longer occupy the topic-title row");
  const vocabularyTreeLetters=page.locator("#theory-tree .theory-category-icon--vocabulary").first().locator(".abc-letter");
  assert.equal(await vocabularyTreeLetters.count(),3,"vocabulary icon should expose its three-letter ABC glyph");
  assert.deepEqual(await vocabularyTreeLetters.evaluateAll(nodes=>nodes.map(node=>node.textContent.trim().toLowerCase())),["a","b","c"],"vocabulary icon should retain the bilingual letter glyph");
  const vocabularyIconLetters=page.locator("#theory-category .theory-category-icon--vocabulary .abc-letter");
  assert.equal(await vocabularyIconLetters.count(),3,"vocabulary detail icon should show all three ABC letters");
  assert.deepEqual(await vocabularyIconLetters.evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).color)),["rgb(47, 110, 158)","rgb(217, 119, 54)","rgb(46, 139, 101)"],"ABC detail letters should use blue, orange and green respectively");
  assert.deepEqual(await vocabularyIconLetters.evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).webkitTextFillColor)),["rgb(47, 110, 158)","rgb(217, 119, 54)","rgb(46, 139, 101)"],"ABC detail letters should visibly retain blue, orange and green text fill");
  await page.locator("#theory-back").click();
   assert.ok(await page.locator("#theory-tree .theory-tree-category-icon svg").count() > 0, "category rows should use line icons rather than the former text glyphs");
  assert.equal(await page.locator("#theory-detail .back-control").count(), 1, "detail should contain exactly one back arrow");
  await unitRows.nth(3).click();
  const unitFourTopics=page.locator("#theory-tree .theory-tree-topic");
  assert.deepEqual(await unitFourTopics.locator(".theory-tree-topic-name").allInnerTexts(),["Cantidades y artículos","Números cardinales y ordinales","Comida y productos","Pedir en un café"],"Unit 4 should group food vocabulary and ordering with the relevant quantity grammar");
  const unitFourChecks=[
    {title:"Cantidades y artículos",terms:["artículo partitivo","del pane","dello zucchero","della frutta","dell’acqua","dei pomodori","degli spaghetti","delle mele"]},
    {title:"Números cardinales y ordinales",terms:["Números cardinales","Ordinales en singular","Ordinales en plural","zero","venti","cento","primo","prima","primi","prime","decimo"]},
    {title:"Comida y productos",terms:["il pane","la pasta","il riso","il pesce","la frutta","l’acqua"]},
    {title:"Pedir en un café",terms:["Un caffè, per favore.","Un cappuccino, grazie.","Il menù, per favore.","Il conto, per favore."]}
  ];
  for(let i=0;i<unitFourChecks.length;i++){
    await unitFourTopics.nth(i).click();
    const body=page.locator("#theory-description");
    const content=(await body.innerText()).replace(/\s+/g," ");
    for(const term of unitFourChecks[i].terms) assert.ok(content.includes(term),"Unit 4 topic should include "+term);
    assert.ok(await body.locator("table").count()>0,"Unit 4 topics should present reference or applied examples");
    await page.locator("#theory-back").click();
  }

  await unitRows.nth(5).click();
  const unitSixTopics=page.locator("#theory-tree .theory-tree-topic");
  assert.deepEqual(await unitSixTopics.locator(".theory-tree-topic-name").allInnerTexts(),["Días y fechas","Medidas y cantidades","La hora","Precios y pagos"],"Unit 6 should apply the numbers introduced in Unit 4 to dates, measures, time and prices");
  const unitSixChecks=[
    {title:"Días y fechas",terms:["lunedì","domenica","gennaio","Il mio compleanno è il primo maggio."]},
    {title:"Medidas y cantidades",terms:["un chilo","mezzo litro","un etto","Un chilo di mele.","Due etti di formaggio."]},
    {title:"La hora",terms:["Che ora è?","È l’una.","Sono le due.","È mezzogiorno.","È mezzanotte.","L’appuntamento è alle otto."]},
    {title:"Precios y pagos",terms:["Unidad 4","Costare (costar) en presente","Quanto costa?","Costa cinque euro.","Sono dieci euro.","Il totale è venti euro."]}
  ];
  for(let i=0;i<unitSixChecks.length;i++){
    await unitSixTopics.nth(i).click();
    const body=page.locator("#theory-description");
    const content=(await body.innerText()).replace(/\s+/g," ");
    for(const term of unitSixChecks[i].terms) assert.ok(content.includes(term),"Unit 6 topic should include "+term);
    assert.ok(await body.locator("table").count()>0,"Unit 6 topics should present reference or applied examples");
    await page.locator("#theory-back").click();
  }

  // Use a developed Unit 1 topic for pronunciation interaction; Units 1–3 share the same tap-to-speak model.
  await unitRows.nth(0).click();
  await page.locator("#theory-tree .theory-tree-topic").first().click();
  const manualPronunciation = page.locator("#theory-description .theory-target-tap").first();
  assert.ok(await manualPronunciation.count() > 0, "short target-language text should be directly tappable");
  assert.equal(await manualPronunciation.evaluate(el => getComputedStyle(el).color), "rgb(182, 106, 50)", "Italian target text should use the alternate Italian accent color");
  assert.equal(await manualPronunciation.getAttribute("data-locale"), "it-IT", "Italian target text must declare the it-IT locale");
  assert.equal(await manualPronunciation.getAttribute("role"), "button", "tappable target text should expose button semantics");
  await manualPronunciation.click();
  await page.waitForFunction(() => window.__spoken?.length > 0);
  assert.equal(await page.evaluate(() => window.__spoken.at(-1).lang), "it-IT", "tapping target text must invoke the Italian voice");
  assert.equal(await page.evaluate(() => window.__spoken.at(-1).text.replace(/\s*\/\s*/g, " / ").replace(/\s+/g, " ").trim()), (await manualPronunciation.innerText()).replace(/\s*\/\s*/g, " / ").replace(/\s+/g, " ").trim(), "tapping target text must read that exact text, ignoring visual line breaks");
  assert.equal(await page.locator("#theory-description .theory-target-tap + .speak-button").count(), 0, "short target text must not show a redundant play icon");
  assert.ok(await page.locator("#theory-detail .theory-topic-heading").evaluate(el => parseFloat(getComputedStyle(el).marginBottom) <= 4), "detail heading should sit close to the start of its explanation");
  assert.ok(await page.locator("#theory-detail .theory-slide-content").evaluate(el => parseFloat(getComputedStyle(el).paddingTop) <= 2), "theory body should start close below the topic heading");
  await page.locator("#theory-back").click();
  assert.equal(await page.locator("#theory-level-list").isVisible(), true, "the single back arrow should return to the unit tree");
  assert.equal(await page.locator("#theory-tree .theory-unit-row[aria-expanded='true']").count(), 1, "returning from detail should preserve the expanded unit");

  await page.locator('.bottom-nav [data-screen="stats"]').click();
  await page.locator("#screen-stats").waitFor({ state: "visible" });
  assert.ok(await page.locator("#statistics-content").count() === 1, "Statistics content should remain mounted");
  assert.equal(await page.locator("#screen-stats > .screen-heading").evaluate(el => getComputedStyle(el).position), "sticky", "Statistics section title should remain fixed while scrolling, like other sections");
  const statsHeading = page.locator("#screen-stats > .screen-heading");
  assert.ok(await statsHeading.evaluate((el, baseline) => Math.abs(el.getBoundingClientRect().top - baseline) < 1, theoryHeadingTop), "Theory and Statistics titles must occupy the same vertical screen line when switching sections");  assert.equal(await statsHeading.evaluate(el => el.getBoundingClientRect().height), 42, "Statistics title row should share the common 42px height");
  const statsSelect = page.locator("#stats-view-select");
  const languageOption = await statsSelect.locator("option").nth(1).getAttribute("value");
  assert.ok(languageOption, "Statistics should expose a language-specific view for the reset test");
  await statsSelect.selectOption(languageOption);
  assert.equal(await statsSelect.inputValue(),languageOption,"Statistics should allow selecting a language-specific view");
  // Re-entering a section must restore its root state, not the previously selected view.
  await page.locator('.bottom-nav [data-screen="theory"]').click();
  await page.locator('.bottom-nav [data-screen="stats"]').click();
  assert.equal(await page.locator("#stats-view-select").inputValue(),"global","reselecting Statistics should restore the global view");
  // Re-entering Theory must also restore its root state, not the previously expanded hierarchy.
  await page.locator('.bottom-nav [data-screen="theory"]').click();
  assert.equal(await page.locator("#theory-tree .theory-unit-row[aria-expanded='true']").count(),0,"reselecting Theory should collapse every unit");
  await page.locator("#theory-tree .theory-unit-row").nth(1).click();
  assert.equal(await page.locator("#theory-tree .theory-unit-row[aria-expanded='true']").count(),1,"the selected unit should expand normally");
  await page.locator('.bottom-nav [data-screen="stats"]').click();
  await page.locator('.bottom-nav [data-screen="theory"]').click();
  assert.equal(await page.locator("#theory-level-list").isVisible(),true,"re-entering Theory should show the hierarchy menu");
  assert.equal(await page.locator("#theory-tree .theory-unit-row[aria-expanded='true']").count(),0,"leaving and returning to Theory should reset its expanded state");
  assert.deepEqual(pageErrors, [], "navigation and section-state resets should not produce browser errors");

  await context.close();
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}