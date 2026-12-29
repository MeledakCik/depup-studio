// Run against the local production server with Playwright available to Node.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const practice = require("../../components/skills/practice.json");
const url = "http://127.0.0.1:3217";

async function verify(browser, lang, width) {
  const page = await browser.newPage({
    viewport: { width, height: 820 },
    reducedMotion: "reduce",
    colorScheme: lang === "id" ? "dark" : "light",
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(8000);
  await page.goto(url + (lang === "id" ? "" : "/en") + "/skills#gallery");
  const visible = selector => page.locator(selector + ":visible").first();
  const click = selector => visible(selector).click();
  const fit = async message => assert(await page.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth), message);
  await visible('[data-view=gallery] li').waitFor();
  await click(".catalog-more");
  const cards = page.locator('[data-view=gallery] li');
  assert.equal(await cards.count(), 37);
  const allPrompts = new Set();
  for (const card of await cards.all()) {
    const key = (await card.locator("a.catalog-item").getAttribute("id")).slice(6);
    const [, one, issue, two, remaining] = practice[key][lang];
    await card.locator(".gallery-try").click();
    await click('.lab-wrap a[href="#toolkit"]');
    const comparison = visible(".compare-sample p");
    assert.equal(await comparison.innerText(), issue + " " + remaining, key);
    await click(".result-kit .edition-picker button:last-child");
    assert.equal(await comparison.innerText(), await card.locator(".catalog-item p").innerText(), key);
    assert.deepEqual((await page.locator(".self-check label").allTextContents()).slice(0,2), [one, two]);
    for (let i = 0; i < 5; i++) {
      await click("#template-choice");
      await click("#template-choice-option-" + i);
      const text = await visible(".result-kit .skill-example").innerText();
      assert(text.includes("(" + key + ")") && !text.includes("undefined"), key);
      assert(!allPrompts.has(text), key);
      allPrompts.add(text);
    }
    await fit(key);
    assert.equal(await visible(".self-check a").getAttribute("href"), "/skill-examples/" + lang + "/" + key + ".html");
    await click("#video button:first-child");
  }
  assert.equal(allPrompts.size, 185);
  assert.equal(await page.evaluate(() => performance.getEntriesByType("resource").filter(r => r.name.includes(".mp4")).length), 0);
  assert.deepEqual(errors, []);
  console.log(lang, width, "37 comparisons and 185 templates passed");
  await page.close();
}
async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    await Promise.all([verify(browser, "id", 320), verify(browser, "en", 1280)]);
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
