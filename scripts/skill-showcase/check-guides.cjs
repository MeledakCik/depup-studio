// Run against a production build with Playwright and Chromium available to Node.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const site = "http://127.0.0.1:3217";

async function verify(page) {
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.setDefaultTimeout(12000);
  const click = selector => page.locator(selector).first().click();
  const open = async id => {
    await page.evaluate(key => { location.hash = key; }, id);
    await page.locator("#" + id).first().waitFor({ state:"attached" });
  };
  for (const [width, scheme, prefix] of [[320, "dark", "/en"], [1240, "light", ""]]) {
    await page.setViewportSize({ width, height:860 });
    await page.emulateMedia({ reducedMotion:"reduce", colorScheme:scheme });
    await page.goto(site + prefix + "/skills#start");
    await page.waitForTimeout(600);
    assert.equal(await page.locator("#guide-links a").count(), 5);
    await click("#task-choice");
    assert.equal(await page.locator("#task-choice-list .choice-section").count(), 5);
    await page.locator("#task-choice-panel input").fill("dashbord");
    await page.keyboard.press("Enter");
    assert(page.url().includes("business-intelligence"));
    await click("#app-choice");
    await click("#app-choice-option-6");
    await click(".app-choice a");
    await page.locator("#setup-host").waitFor();
    assert.equal(await page.locator("#setup-host-value").textContent(), "ChatGPT");
    await click("#setup-host");
    await click("#setup-host-option-1");
    assert.equal(await page.locator("#app-choice-value").textContent(), "Claude Code");
    await click(".run-check summary");
    assert.match(await page.locator(".run-check code").innerText(), /number_check\.py --auto/);
    assert.match(await page.locator(".run-check a").getAttribute("href"), /focus19\/example\.json$/);
    await click(".run-check summary");
    await open("start");
    await click(".skill-lens button:nth-child(3)");
    await page.locator(".skill-lens li").first().waitFor();
    await open("catalog");
    await click(".catalog-library button[aria-haspopup=dialog]");
    await click(".skill-compare > button.skill-inline");
    assert.equal(await page.locator(".compare-grid article").count(), 3);
    await click('.compare-grid a[href="#playground"]');
    await page.locator(".lab-stage").waitFor();
    await open("catalog");
    await page.locator("#skill-catalog-search").fill("mcp");
    await page.keyboard.press("Escape");
    await click(".intent-choices button");
    await click(".catalog-reset > button:last-child");
    await click(".catalog-filter");
    await click("#skill-catalog-focus");
    await page.locator("#skill-catalog-focus-list small").first().waitFor();
    await page.keyboard.press("Escape");
    await click(".catalog-filter");
    await open("films");
    await page.locator("#film-kind").waitFor();
    await click(".catalog-more");
    assert.equal(await page.locator(".film-card").count(), 37);
    await click("#film-kind");
    await click("#film-kind-option-tutorial");
    await click(".film-card button");
    await page.waitForFunction(() => document.querySelector(".skill-film-dialog video")?.currentTime > .2);
    assert.equal(await page.locator(".skill-film-dialog video").evaluate(v => v.duration), 128);
    await click(".skill-film-dialog .film-transcript summary");
    await click(".skill-film-dialog .film-transcript li:nth-child(4) button");
    await page.waitForFunction(() => document.querySelector(".skill-film-dialog video")?.currentTime >= 24);
    await page.keyboard.press("Escape");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth),width);
    await open("quality");
    await page.locator(".model-gallery h3").first().waitFor();
    const metrics = require("../../components/skills/search-snapshot.json");
    assert((await page.locator(".model-gallery").innerText()).includes(String(metrics.both.top1)));
    const release = require("../../components/skills/foundation.json");
    const lang = prefix ? "en" : "id";
    await click("#foundation-choice");
    assert.equal(await page.locator("#foundation-choice-list [role=option]").count(), 37);
    await page.locator("#foundation-choice-panel input").fill("business intelligence");
    await page.keyboard.press("Enter");
    const check = release.skills["business-intelligence"];
    assert.equal(await page.locator(".foundation-instruction p").textContent(), check[lang]);
    assert((await page.locator(".foundation-prior small").textContent()).includes(check.case));
    assert.equal(await page.locator(".count-example a").getAttribute("href"), "#count-results");
    assert.equal(await page.locator(".foundation-instruction .film-links a").first().getAttribute("href"), prefix + "/skills/business-intelligence");
    {
      const field = require("../../components/skills/field-results.json");
      const options = page.locator("#field-results .bench-controls [role=group]");
      const verifyCounts = async (row, topics) => {
        const expected = [row.base.correct, row.guide.correct];
        const actual = await page.locator(".field-outcome strong").allTextContents();
        assert.deepEqual(actual.map(x=>parseInt(x)), expected);
        assert.equal(await page.locator(".field-breakdown tbody tr").count(),topics);
      };
      await click(".field-breakdown summary");
      await click(".math-groups summary");
      assert.equal(await page.locator(".math-groups tbody tr").count(),3);
      await click(".math-groups summary");
      for (const mode of [0, 1, 2]) {
        await options.first().locator("button").nth(mode).click();
        for (const [i, row] of field.runs.entries()) {
          await options.last().locator("button").nth(i).click();
          await verifyCounts([row.overall, row.split.project, row.sql][mode], mode === 0 ? 17 : 6);
        }
      }
      assert.match(await page.locator(".foundation-tool").innerText(), /30/);
      assert.equal(await page.locator(".overlap-example a").getAttribute("href"), "#overlap-results");
      for (const name of [".overlap-example", ".count-example", ".archive-example"]) {
        await click(name+" summary");
        assert.equal(await page.locator(name+" div").count(), 2);
        await click(name+" summary");
      }
      const counts = require("../../components/skills/count-results.json");
      const overlap = require("../../components/skills/overlap-results.json");
      const demo = page.locator("#overlap-results");
      for (const [i, answer] of ["P","01 · Z · p","01 · P · Z · p"].entries()) {
        await demo.locator("button").nth(i).click();
        assert.equal(await demo.locator(".overlap-answer span").innerText(), answer);
        assert.equal(await demo.locator("button[aria-pressed=true]").count(), 1);
      }
      for (const [i, name] of ["triple","regions","long","membership","domain","limits","main"].entries()) {
        const pair = overlap.sections[name];
        const scores = await demo.locator("tbody tr").nth(i).locator("td b").allTextContents();
        assert.deepEqual(scores.map(Number),[pair.base.correct,pair.guide.correct]);
      }
      const countControls = page.locator("#count-results [role=group]");
      for (const [i, run] of counts.runs.entries()) {
        await countControls.last().locator("button").nth(i).click();
        for (const [index,key] of ["main","classify","sets","domain","limits","membership"].entries()) {
          await countControls.first().locator("button").nth(index).click();
          const scores = await page.locator(".count-scores strong").allTextContents();
          const pair = run.sections[key];
          assert.deepEqual(scores.map(x=>parseInt(x)), [pair.base.correct,pair.guide.correct]);
        }
      }
      assert.match(await page.locator("#field-results .field-caption").innerText(), /1[,.]110/);
      await click(".field-breakdown summary");
      await click(".math-practice summary");
      for (const [idx, expected] of [[3,2,2], [25,5,4], [5,2,1]].entries()) {
        await page.locator(".math-practice > .math-options button").nth(idx).click();
        const inputs = page.locator(".math-fields input");
        for (const [i,n] of expected.entries()) await inputs.nth(i).fill(String(n));
        await click(".math-practice [type=submit]");
        assert.match(await page.locator(".math-practice [role=status]").textContent(), /3\/3/);
        await inputs.last().fill("0");
        assert.equal(await page.locator(".math-fields [aria-invalid=true]").count(),1);
      }
      await click(".math-practice summary");
      const apps = page.locator(".field-host");
      assert.equal(await apps.count(), 9);
      for (const [i, app] of field.platforms.entries()) {
        await apps.nth(i).locator("summary").click();
        const detail = await apps.nth(i).locator("p").innerText();
        assert(detail.includes(app.note[prefix?1:0]));
        await apps.nth(i).locator("summary").click();
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    const actions = require("../../components/skills/action-benchmark.json");
    for (const [modelIdx,model] of ["mini","multi"].entries()) {
      await page.locator(".action-bench > .bench-controls [role=group]").first().locator("button").nth(modelIdx).click();
      for (const [hostIdx,host] of ["codex","claude"].entries()) {
        await page.locator(".action-bench > .bench-controls [role=group]").last().locator("button").nth(hostIdx).click();
        const values = actions.runs.filter(r => r.model === model && r.host === host);
        for (const [i, row] of values.entries()) {
          const label = await page.locator(".bench-compare strong").nth(i).innerText();
          assert(label.startsWith(String(row.first) + " / " + actions.tasks));
        }
      }
    }
    await click(".action-bench summary");
    await click(".action-bench details [role=group] button:last-child");
    assert.equal(await page.locator(".action-bench li").count(), 5);
    await click(".action-bench li button");
    const selectedName = await page.locator(".action-bench li button span").first().textContent();
    assert.equal(await page.locator(".bench-focus strong").textContent(), selectedName);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    const precision = require("../../components/skills/precision.json");
    await click(".precision-results summary");
    const filters = page.locator(".precision-filter button");
    for (const [index, category] of ["all", "id", "en", "near"].entries()) {
      await filters.nth(index).click();
      const report = precision.models.mini.groups[category];
      assert((await page.locator(".precision-results caption").textContent()).includes(String(report.adaptive.attempts)));
      assert.equal(await page.locator(".precision-results tbody tr:first-child td:last-child").textContent(), String(report.adaptive.first));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    await open("builder");
    await click(".fill-sample");
    const field = page.locator(".prompt-check input");
    assert.equal(await field.isChecked(), false);
    const sample = await page.locator("#check-sample").textContent();
    await field.focus();
    await page.keyboard.press("Space");
    await click('.builder-grid button[type=submit]');
    assert((await page.locator("#generated-prompt").innerText()).includes(sample));
    await click("#builder-skill");
    await page.locator("#builder-skill-panel input").fill("software testing");
    await page.keyboard.press("Enter");
    assert.equal(await field.isChecked(), false);
    assert.equal(await page.locator("#check-sample").textContent(), release.skills["software-testing"][lang]);
    await click(".fill-sample");
    await click('.builder-grid button[type=submit]');
    assert(!(await page.locator("#generated-prompt").innerText()).includes(sample));
    await field.check();
    const tips = release.skills["software-testing"];
    for (const level of [0, 1, 2, 3]) {
      await click("#builder-depth");
      await click("#builder-depth-option-" + level);
      const expected = level === 0 ? tips.quick[lang] : level === 1 ? tips[lang] : tips.deep[lang];
      assert((await page.locator("#check-sample").textContent()).includes(expected));
      await click('.builder-grid button[type=submit]');
      const prompt = await page.locator("#generated-prompt").innerText();
      assert(prompt.includes(expected));
      if (level === 3) assert(prompt.includes(lang === "en" ? "independently" : "independen"));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    await open("start");
    await click(".proof-example summary");
    assert.equal(await page.locator(".proof-example p span").textContent(), release.skills["software-testing"][lang]);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    if (width < 700) await page.locator(".skill-dock a").first().waitFor();
    console.log(width, "guided search, apps, comparison, filters, transcripts and evaluation OK");
  }
  assert.deepEqual(errors, []);
}
(async () => {
  const browser = await chromium.launch({ headless:true });
  try { await verify(await browser.newPage()); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
