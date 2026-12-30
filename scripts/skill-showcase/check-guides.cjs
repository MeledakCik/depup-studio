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
