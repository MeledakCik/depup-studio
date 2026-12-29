const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const practice = require("../../components/skills/practice.json");
const site = "http://127.0.0.1:3217";

async function audit(browser,lang,width) {
  const p=await browser.newPage({viewport:{width,height:844},reducedMotion:"reduce",colorScheme:"dark"});
  const problems=[];
  p.on("pageerror",error=>problems.push(error.message));
  const url=site+(lang==="id"?"":"/en")+"/skills";
  p.setDefaultTimeout(9000);
  await p.goto(url+"#gallery");
  const cards=p.locator('[data-view="gallery"] li');
  await cards.first().waitFor();
  await p.locator(".catalog-more").click();
  assert.equal(await cards.count(),37);
  const keys = await cards.locator("a.catalog-item").evaluateAll(links=>links.map(link=>link.id.slice(6)));
  assert.deepEqual(keys.slice().sort(),Object.keys(practice).sort());
  for(const [index,key] of keys.entries()) {
    const card=cards.nth(index);
    assert.equal(await card.locator("h3").innerText(),practice[key][lang][0]);
    assert(await card.locator(".gallery-art").evaluate(el=>el.scrollWidth <= el.clientWidth+1),key+" gallery overflow");
    await card.locator(".gallery-try").click();
    const [title,,whyA,,whyB]=practice[key][lang];
    const report=p.locator(".lab-report p");
    const steps=p.locator(".lab-step");
    assert.equal(await p.locator(".lab-output header strong").innerText(),title);
    assert.equal(await report.innerText(),whyA+" "+whyB,key);
    await steps.nth(0).click();
    assert.equal(await report.innerText(),whyB,key);
    await steps.nth(1).click();
    assert.equal(await report.innerText(),await card.locator(".catalog-item p").innerText(),key);
    assert.equal(await p.locator(".lab-tools a").getAttribute("download"),key+"-"+lang+".txt");
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),key+" mobile width");
    await steps.nth(0).click();
    assert.equal(await report.innerText(),whyA,key);
    await p.locator(".lab-tools button").click();
    assert.equal(await p.locator('.lab-step[aria-pressed="true"]').count(),0);
  }
  assert.equal(await p.evaluate(()=>performance.getEntriesByType("resource").filter(r=>r.name.includes(".mp4")).length),0);
  assert.deepEqual(problems,[]);
  console.log(lang,width,"37 gallery items and 148 practice states OK");
  await p.close();
}

(async()=>{
  const browser=await chromium.launch({headless:true});
  try { await Promise.all([audit(browser,"id",320),audit(browser,"en",1280)]); }
  finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1});
