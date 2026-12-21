import { chromium } from "playwright";
import fs from "node:fs";
const phase = process.argv[2];
const browser = await chromium.launch();
const report = [];
try {
  await Promise.all([[1920,1080],[1366,768],[768,1024],[390,844]].map(async ([width,height]) => {
    const page = await browser.newPage({viewport:{width,height}, reducedMotion:"reduce"});
    const errors = [];
    page.on("pageerror", error=>errors.push(error.message));
    page.on("console", message=>{ if (/hydrat|did not match/i.test(message.text())) errors.push(message.text()); });
    for (const route of ["/","/berita"]) {
      const response = await page.goto("http://localhost:3000"+route);
      const footer = page.locator(".site-footer");
      await footer.waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForTimeout(400);
      if(await page.locator(".journal-notice[open]").count()) await page.keyboard.press("Escape");
      await page.addStyleTag({content:"nextjs-portal{display:none!important}.r-bar,.r-up{visibility:hidden!important}"});
      await footer.evaluate(n=>n.scrollIntoView({block:"end",behavior:"instant"}));
      const result=await page.evaluate(()=>({
        cta:document.querySelector(".closing-section,.contact-banner")?.offsetHeight,
        footer:document.querySelector(".site-footer").offsetHeight,
        overflow:document.documentElement.scrollWidth-innerWidth,
        columns:getComputedStyle(document.querySelector(".footer-main,.institution-footer__grid")).gridTemplateColumns,
        links:[...document.querySelectorAll(".closing-section a,.contact-banner a,.site-footer a")].map(a=>a.getAttribute("href")),
      }));
      const name=route==="/"?"beranda":"berita";
      await footer.screenshot({path:import.meta.dirname+"/"+phase+"-"+name+"-"+width+"-footer.png"});
      if(route==="/") { const cta=page.locator(".closing-section,.contact-banner"); await cta.evaluate(n=>n.scrollIntoView({block:"center",behavior:"instant"})); await cta.screenshot({path:import.meta.dirname+"/"+phase+"-"+name+"-"+width+"-cta.png"}); }
      report.push({width,route,status:response.status(),...result,errors:[...errors]});
    }
    await page.close();
  }));
} finally { await browser.close(); }
fs.writeFileSync(import.meta.dirname+"/"+phase+".json",JSON.stringify(report,null,2));

