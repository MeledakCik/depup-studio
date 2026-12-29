// Capture live exercises from an isolated, production-mode localhost site.
const { chromium } = require("playwright");
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const cases = require("../../components/skills/practice.json");
const folder = process.argv[2];
const tutorial = process.env.CAPTURE_GUIDE === "1";
const site = "http://127.0.0.1:3217";

async function exercise(page, skill, lang) {
  assert(Object.hasOwn(cases,skill));
  const target = path.join(folder, lang, skill);
  if (process.env.RESUME_CAPTURE && fs.existsSync(path.join(target,"timeline.json"))) return;
  fs.mkdirSync(target, { recursive: true });
  await page.goto(site + (lang === "id" ? "" : "/en") + "/skills?skill=" + skill + "#playground");
  const stage = page.locator(".lab-stage");
  const steps = stage.locator(".lab-step");
  const [title, a, whyA, b, whyB] = cases[skill][lang];
  await stage.getByText(a, { exact: false }).first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: `
    .lab-stage { position:fixed; inset:0; z-index:9999; padding:38px 46px; align-content:center; gap:44px; }
    .lab-stage .lab-controls h3 {font-size:26px}
    .lab-stage .lab-report p, .lab-stage .lab-step {font-size:17px}
    .lab-stage .lab-controls p {font-size:16px}
    .lab-stage .lab-output {padding:24px}
    .lab-stage .lab-output, .lab-stage .lab-controls {align-self:stretch}
  ` });
  await page.evaluate(() => {
    const ring = document.createElement("span");
    ring.style.cssText = "position:fixed;pointer-events:none;z-index:2147483647;border:2px solid #0057c3;box-shadow:0 0 0 2px white;background:#0059ff22;border-radius:50%;width:24px;height:24px;transform:translate(-50%,-50%);left:-50px;top:-50px";
    document.body.append(ring);
    window.addEventListener("mousemove", e => {
      ring.style.left=e.clientX+"px";
      ring.style.top=e.clientY+"px";
    });
  });
  const frames = [];
  const frame = async time => {
    const file = frames.length + ".png";
    await page.screenshot({ path: path.join(target, file) });
    frames.push({ time, file });
  };
  let prev;
  const point = async (node, t, dx, dy) => {
    const box = await node.boundingBox();
    assert(box.y >= 0 && box.y + box.height <= 576, skill + " cropped");
    const next = [box.x + dx,box.y + dy];
    if (prev) {
      for (const n of [1,2,3]) {
        const f = n / 4;
        await page.mouse.move(...prev.map((v,i) => v + (next[i]-v)*f));
        await frame(t - .4 + n/10);
      }
    }
    prev = next;
    await page.mouse.move(...next);
    await frame(t);
  };
  const report = stage.locator(".lab-report p");
  const task = await stage.locator("h3").innerText();
  await frame(0);
  await point(report, 7, -10, 13);
  await point(steps.nth(0), 13, 28, 26);
  await page.mouse.click(...await steps.nth(0).evaluate(el => {
    const r=el.getBoundingClientRect(); return [r.x+28,r.y+26];
  }));
  await frame(16);
  assert.equal(await report.innerText(), whyB);
  await point(report, 23, -10, 13);
  await point(steps.nth(1), 28, 28, 26);
  await steps.nth(1).click({ position: {x:28,y:26} });
  await frame(32);
  const final = await report.innerText();
  assert.equal(await stage.locator('[aria-pressed="true"]').count(), 2);
  assert(![whyA,whyB].includes(final));
  await point(report, 39, -10, 13);
  await point(stage.locator(".lab-tools a"), 45, 8, 19);
  const lines = lang === "id" ?
    [task, whyA, "Pilih tindakan pertama. " + a + ".", whyB, "Sekarang, " + b + ".", "Periksa contoh hasilnya dan unduh catatan latihan untuk dicoba kembali."] :
    [task, whyA, "Choose the first action. " + a + ".", whyB, "Next, " + b + ".", "Review the example result and download your notes to repeat the exercise."];
  fs.writeFileSync(path.join(target, "timeline.json"), JSON.stringify({ title, frames, lines, final }));
  console.log(lang,skill);
}

async function capture(page, skill, lang) {
  assert(Object.hasOwn(cases,skill));
  const target = path.join(folder,lang,skill,"tutorial");
  if (process.env.RESUME_CAPTURE && fs.existsSync(path.join(target,"timeline.json"))) return;
  fs.mkdirSync(target,{recursive:true});
  await page.goto(site + (lang==="id"?"":"/en")+"/skills?skill="+skill+"#playground");
  await page.locator(".lab-output header strong").getByText(cases[skill][lang][0],{exact:true}).or(page.locator(".lab-output header strong").filter({hasText:cases[skill][lang][0]})).first().waitFor();
  await page.evaluate(()=>document.fonts.ready);
  await page.addStyleTag({content:`
    .skill-header{visibility:hidden!important}
    .skill-width{width:94%!important} .builder-grid{gap:2rem}
    .skill-actions,.builder-grid,.setup-guide,.skill-explorer{scroll-margin:12px}
  `});
  const frames=[];
  const loc=sel=>page.locator(sel).first();
  async function take(t,section,focus,offset=0){
    if(section)await loc(section).evaluate((el,delta)=>window.scrollTo({top:scrollY+el.getBoundingClientRect().top-20+delta,behavior:"instant"}),offset);
    if(focus)await loc(focus).evaluate(el=>el.focus({preventScroll:true}));
    await page.waitForTimeout(70);
    const file=frames.length+".png";
    await page.screenshot({path:path.join(target,file)});
    frames.push({time:t,file});
  }
  await loc('.lab-step').click();
  await page.locator('.lab-step').last().click();
  await take(0,'.lab-stage','.lab-wrap a[href="#builder"]');
  await loc('.lab-wrap a[href="#builder"]').click();
  assert((await loc('textarea[name=goal]').inputValue()).length>0);
  await take(4,'.builder-grid','textarea[name=goal]');
  await take(8,'.builder-grid','input[name=limits]',145);
  await loc('#builder-format').click();
  await take(12,null);
  await loc('#builder-format-option-3').click();
  await take(16,'.builder-grid','button[type=submit]',230);
  await loc('#builder button[type=submit]').click();
  await take(20,'.builder-grid','#generated-prompt');
  assert((await loc('#generated-prompt').innerText()).includes(skill));
  await take(24,'.builder-grid','#generated-prompt button');
  await take(30,'.builder-grid','#generated-prompt a');
  await loc('#generated-prompt a').click();
  await take(32,'.setup-guide','#setup-host');
  await take(39,'.setup-guide','.setup-fields a[download]');
  await page.locator('.first-steps button').nth(1).click();
  await take(46,'.setup-guide','#first-content button');
  await page.locator('.first-steps button').nth(2).click();
  await take(55,'.setup-guide','#first-content');
  await loc('#show-results').click();
  await loc('.case-answer').waitFor();
  await take(64,'.recorded-example');
  await take(69,'.recorded-example','.case-source',140);
  await take(72,'.recorded-example','.case-downloads a');
  fs.writeFileSync(path.join(target,'timeline.json'),JSON.stringify({frames}));
  console.log(lang,skill);
}

(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    const jobs = ["id","en"].flatMap(lang => (process.argv[3] ? [process.argv[3]] : Object.keys(cases)).map(skill => [skill,lang]));
    await Promise.all([1,2].map(async () => {
      const page = await browser.newPage({viewport:{width:1024,height:576},reducedMotion:"reduce",colorScheme:"light"});
      page.setDefaultTimeout(6500);
      while (jobs.length) await (tutorial ? capture : exercise)(page, ...jobs.shift());
    }));
  } finally { await browser.close(); }
})().catch(err=>{ console.error(err); process.exitCode=1; });
