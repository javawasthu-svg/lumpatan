import assert from "node:assert/strict";
import fs from "node:fs";
import {chromium} from "playwright";
const dir=import.meta.dirname;
const before=JSON.parse(fs.readFileSync(dir+"/sebelum.json"));
const after=JSON.parse(fs.readFileSync(dir+"/sesudah.json"));
for(const current of after){
 const old=before.find(x=>x.route===current.route&&x.width===current.width);
 assert.equal(current.status,200);
 assert.equal(current.overflow,0);
 assert.deepEqual(current.errors,[]);
 assert.ok(current.footer<old.footer);
 assert.ok(old.links.every(href=>current.links.includes(href)));
 if(current.route==="/"){
  assert.ok(current.cta<old.cta);
  assert.equal(current.links.filter(href=>href==="/pelayanan").length,1);
 }
 if(current.width>=1366){
  assert.equal(current.columns.split(" ").length,3);
  assert.ok(current.footer>=280&&current.footer<=380);
  if(current.cta)assert.ok(current.cta>=140&&current.cta<=200);
 }
}
const browser=await chromium.launch();
try{
 const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
 await page.goto("http://localhost:3000/");
 const banner=page.locator(".contact-banner");
 await banner.waitFor();
 await page.waitForTimeout(650);
 if(await page.locator(".journal-notice[open]").count())await page.keyboard.press("Escape");
 const service=banner.getByRole("link",{name:"Lihat pelayanan"});
 await service.focus();
 assert.equal(await service.evaluate(n=>n.matches(":focus-visible")),true);
 await service.press("Enter");
 await page.waitForURL("**/#layanan");
 await banner.getByRole("link",{name:"Hubungi kami"}).click();
 await page.waitForURL("**/#kontak");
 await page.getByRole("button",{name:"Tema",exact:true}).click();
 await page.locator(".r-option").nth(1).click();
 await page.keyboard.press("Escape");
 assert.equal(await page.locator(".village-os").getAttribute("data-village-theme"),"night");
 assert.equal(await banner.evaluate(n=>getComputedStyle(n).backgroundColor),"rgb(11, 32, 29)");
 await page.addStyleTag({content:"nextjs-portal{display:none!important}"});
 await banner.screenshot({path:dir+"/sesudah-malam-390-cta.png"});
 await page.locator(".site-footer").screenshot({path:dir+"/sesudah-malam-390-footer.png"});
 await page.locator(".institution-footer").getByRole("link",{name:"Berita Desa",exact:true}).click();
 await page.waitForURL("**/berita");
 assert.equal(await page.locator(".institution-footer").count(),1);
 console.log("Lulus: delapan perbandingan rute dan layar, semua tujuan lama, dua aksi CTA, fokus keyboard, tema malam dan navigasi footer.");
}finally{await browser.close();}

