import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright";

const site = "https://saikumar1767.github.io";
const axe = createRequire(import.meta.url).resolve("axe-core/axe.min.js");
let browser;

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
});
after(async () => browser?.close());

// Serve the actual release under its production origin without sending any network traffic.
async function open(t, width, height, javaScriptEnabled = true) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce", javaScriptEnabled });
  page.setDefaultTimeout(3500);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", event => {
    if (event.type() === "error" && !event.text().includes("Failed to load resource")) errors.push(event.text());
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.route("**/*", async route => {
    const url = new URL(route.request().url());
    if (url.origin !== site) {
      errors.push("Unexpected request to " + url.hostname);
      return route.abort();
    }
    const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    return route.fulfill({ path: resolve("dist", file) });
  });
  await page.goto(site);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

for (const [width, height] of [[320, 720], [390, 844], [1024, 768], [1280, 720], [1363, 936], [1440, 900], [1250, 1100]]) {
  test(`Navigation, layout and accessibility at ${width}×${height}`, async t => {
    const page = await open(t, width, height);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    assert.ok(await page.locator(".navbar > .resume-link").isVisible());
    const actions = await page.locator(".actions").boundingBox();
    assert.ok(actions.y + actions.height <= height);
    assert.equal(await page.locator("h1").count(), 1);
    const menu = page.locator(".mobile summary");
    if (await menu.isVisible()) {
      await menu.click();
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      assert.ok(await menu.evaluate(el => document.activeElement === el && !el.parentElement.open));
    }
    for (const id of ["work", "experience", "projects", "education", "contact", "top"]) {
      if (await menu.isVisible()) await menu.click();
      await page.locator(`nav:visible a[href="#${id}"]`).click();
      await page.waitForSelector(`nav a[href="#${id}"][aria-current="location"]`, { state: "attached" });
      const header = await page.locator("header").boundingBox();
      const section = await page.locator("#" + id).boundingBox();
      assert.ok(section.y >= header.height - 1, id + " is obscured");
    }
    await page.addScriptTag({ path: axe });
    const violations = await page.evaluate(async () =>
      (await window.axe.run()).violations.map(issue => [issue.id, issue.nodes[0].target]));
    assert.deepEqual(violations, []);
  });
}

test("The introduction and shared title match the profile with and without JavaScript", async t => {
  const title = "Sai Kumar Reddy Kasarla | Applied AI and Full-Stack Engineer";
  for (const scripting of [false, true]) {
    const page = await open(t, 390, 844, scripting);
    assert.equal(await page.title(), title);
    assert.equal(await page.locator("h1").textContent(), "Hi, I’m Sai Kumar.");
    assert.equal(await page.locator(".portrait img").evaluate(img => img.naturalWidth > 0), true);
    assert.match(await page.locator("#top").textContent(), /AI tools/);
    assert.match(await page.locator("#contact").textContent(), /forward-deployed/);
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      assert.equal(await page.locator(selector).getAttribute("content"), title);
    }
    assert.doesNotMatch(await page.locator("head").innerHTML(), /equity risk/i);
    assert.equal(await page.locator(".actions .primary").getAttribute("href"), "#work");
  }
});

test("The build contains working navigation and direct contact without JavaScript", async t => {
  const page = await open(t, 390, 844, false);
  assert.match(await page.locator("main").innerText(), /ExodusPoint Capital Management/);
  assert.ok(await page.locator('a[href^="mailto:"]').isVisible());
  assert.equal(await page.locator("form").isVisible(), false);
  const pdf = await readFile("dist" + await page.locator(".navbar > .resume-link").getAttribute("href"));
  assert.equal(pdf.toString("ascii", 0, 5), "%PDF-");
  assert.ok(await page.evaluate(() => [...document.querySelectorAll('a[href^="#"]')]
    .every(a => document.getElementById(a.hash.slice(1)))));
});

test("Work samples explain the evidence and react to input without a backend", async t => {
  const page = await open(t, 390, 844);
  await page.locator(".actions .primary").click();
  assert.equal(new URL(page.url()).hash, "#work");
  assert.equal(await page.locator("main > section").nth(1).getAttribute("id"), "work");
  await page.getByText("Inside the AI workflow").click();
  assert.match(await page.locator("#sentinelops").innerText(), /LangGraph/);
  await page.getByText("Reproduce the evaluation").click();
  assert.match(await page.locator("#sentinelops pre").innerText(), /run_eval_summary/);
  await page.getByRole("button", { name: "2. Evidence" }).click();
  assert.match(await page.locator(".readout").innerText(), /connection pool/);
  await page.getByRole("button", { name: "3. Decision" }).click();
  assert.match(await page.locator(".readout").innerText(), /approve/);
  await page.locator(".archive > summary").click();
  assert.deepEqual(await page.locator(".archive [data-project]").evaluateAll(nodes =>
    nodes.map(node => node.dataset.project)), [
    "Renewable Energy Analytics", "NHL Leaderboard Stats", "Slot Booking Application", "Fake News Detection System",
  ]);
  await page.locator(".city select").selectOption("Los Angeles");
  assert.match(await page.locator(".results").innerText(), /Sunset Sessions/);
  await page.locator(".archive details summary").click();
  assert.ok(await page.locator(".archive details p").isVisible());
  assert.equal(await page.locator('#projects a[href="https://github.com/saikumar1767"]').count(), 0);
  assert.equal(await page.evaluate(() => window.dataLayer), undefined);
  assert.equal(await page.locator(".analytics-choice").count(), 0);
});

test("AI, full-stack and infrastructure links lead to the right evidence", async t => {
  const page = await open(t, 390, 844);
  for (const [label, target] of [
    ["TurboHire", "#turbohire"],
    ["ExodusPoint", "#exoduspoint"],
    ["View my work", "#work"],
  ]) {
    await page.locator("#top a").filter({ hasText: label }).click();
    assert.equal(new URL(page.url()).hash, target);
    assert.ok((await page.locator(target).boundingBox()).y >= (await page.locator("header").boundingBox()).height - 1);
  }
  await page.getByText("DevSecOps checks").click();
  assert.ok(await page.getByRole("link", { name: "CI pipeline" }).isVisible());
  const sample = page.locator(".infrastructure-demo");
  assert.match(await sample.innerText(), /sample-dev-vnet/);
  await sample.getByRole("button", { name: "prod" }).click();
  assert.deepEqual(await sample.locator("dd").allTextContents(),
    ["sample-prod-rg", "sample-prod-vnet", "sample-prod-vm-1"]);
  await sample.getByRole("button", { name: "dev" }).click();
  assert.match(await sample.innerText(), /sample-dev-vm-1/);
});

test("Contact validation, repeat submission, provider failure and retry use a mock endpoint", async t => {
  const page = await open(t, 1280, 720);
  let count = 0;
  let resume;
  const gate = new Promise(resolve => { resume = resolve; });
  await page.route("https://api.emailjs.com/**", async route => {
    count++;
    await gate;
    await route.fulfill({ status: count === 1 ? 400 : 200, body: count === 1 ? "internal error" : "OK",
      headers: { "Access-Control-Allow-Origin": site } });
  });
  const message = page.locator("textarea");
  const button = page.locator("button[type=submit]");
  await page.locator('input[name=name]').fill("Test");
  await page.locator('input[name=email]').fill("test@example.com");
  await message.fill("            ");
  await button.click();
  assert.equal(count, 0);
  await message.fill("Question about a role");
  await button.click();
  assert.ok(await button.isDisabled());
  await page.locator("form").evaluate(el => el.requestSubmit());
  resume();
  await page.getByText(/try again/).waitFor();
  assert.equal(count, 1);
  assert.equal(await message.inputValue(), "Question about a role");
  await button.click();
  await page.getByText(/message was sent/).waitFor();
  assert.equal(await message.inputValue(), "");
  assert.equal(count, 2);
});
