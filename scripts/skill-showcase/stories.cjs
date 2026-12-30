const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const narration = require("../../components/skills/story-lines.json");
const capture = process.argv.includes("--capture");

const scenarios = [
  { key:"web-ui-design", controls:[".shop-counter button:last-child",".shop-counter button:first-child"],
    id:["Rp125.000","Rp225.000","Rp125.000"], en:["$12.50","$22.50","$12.50"] },
  { key:"business-intelligence", controls:[".story-adjust label:first-child",".story-adjust label:last-child"],
    id:["Rp300.000","Rp100.000","Rp0"], en:["$300","$100","$0"] },
  { key:"academic-writing", controls:[".story-survey button:nth-child(2)",".story-survey button:nth-child(3)"],
    id:["24 dari 40 responden (60%)","15 dari 20 responden (75%)","9 dari 20 responden (45%)"],
    en:["24 of 40 respondents (60%)","15 of 20 respondents (75%)","9 of 20 respondents (45%)"] },
];

async function run(browser,lang,width) {
  const page = await browser.newPage({viewport:{width,height:width===1152?648:860}, reducedMotion:"reduce"});
  const errors = [];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:3217"+(lang==="id"?"":"/en")+"/skills#stories");
  await page.waitForFunction(()=>document.fonts.status==="loaded");
  await page.waitForTimeout(550);
  const stage = page.locator("#stories");
  for(const [i,scenario] of scenarios.entries()) {
    const folder = capture && width===1152 ? path.join(process.env.DEPUP_LAB,lang,scenario.key) : null;
    if (folder) fs.mkdirSync(folder,{recursive:true});
    await stage.locator(".story-picker button").nth(i).click();
    await stage.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
    for(const [step,expected] of scenario[lang].entries()) {
      if(step) await stage.locator(scenario.controls[step-1]).click();
      const output = await stage.locator("output").innerText();
      assert(output.includes(expected),output+" vs "+expected);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(folder) {
        await page.mouse.move(0,0);
        await page.screenshot({path:path.join(folder,step+".png")});
        if(step<2) {
          const target = stage.locator(scenario.controls[step]);
          await target.focus();
          await target.evaluate(el=>el.focus({focusVisible:true}));
          await page.screenshot({path:path.join(folder,step+"-focus.png")});
        }
      }
    }
    assert.equal(narration[scenario.key][lang].length,3);
    await stage.locator("summary").click();
    await stage.locator("dl").waitFor();
    assert.equal(await stage.locator("dd").count(),3);
    await stage.locator("summary").click();
  }
  assert.deepEqual(errors,[]);
  console.log(lang,width,"9 interactive states OK");
  await page.close();
}
(async()=>{
  const browser = await chromium.launch({headless:true});
  try {
    for (const lang of ["id","en"]) for(const width of [1152,320]) await run(browser,lang,width);
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
