import {chromium} from 'playwright'
import fs from 'node:fs'
const browser=await chromium.launch()
try{
const page=await browser.newPage({viewport:{width:1366,height:768}})
await page.goto("http://localhost:3000")
await page.locator(".dawn-stage[data-ink]").waitFor()
await page.keyboard.press("Escape")
const cdp=await page.context().newCDPSession(page)
const data=[]
await page.addStyleTag({content:"nextjs-portal{visibility:hidden!important}"})
for(let i=0;i<6;i++){
for(const sel of [".site-footer",".dawn","#informasi","#pemerintahan",".site-footer"]){
await page.locator(sel).evaluate(n=>n.scrollIntoView({behavior:'instant'}))
await page.waitForTimeout(160)
}
await cdp.send('HeapProfiler.collectGarbage')
data.push({...await cdp.send("Memory.getDOMCounters"),heap:(await cdp.send("Runtime.getHeapUsage")).usedSize,scene:await page.locator(".bentang,.bore,[data-plane]").count()})
}
fs.writeFileSync(import.meta.dirname+'/stabilitas.json',JSON.stringify(data,null,2))
console.log(data)
for(const theme of ['night','contrast']){
await page.getByRole('button',{name:'Tema',exact:true}).click()
await page.locator('.r-option').nth(theme==='night'?1:2).click()
await page.keyboard.press('Escape')
for(const sel of ['.poster','#statistik-desa','#informasi']){
await page.locator(sel).evaluate(n=>n.scrollIntoView({behavior:'instant',block:'center'}))
await page.waitForTimeout(400)
await page.screenshot({path:import.meta.dirname+'/'+theme+'-'+sel.slice(1)+'.jpg'})
}
}
} finally{await browser.close()}
