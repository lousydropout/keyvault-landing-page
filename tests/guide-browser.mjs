// After a static build, run with Node and playwright-core plus its matching Chromium.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright-core");
const root = path.resolve("out");
const browser = await chromium.launch({ channel: "chromium" });
const problems = [];
async function open(width, javaScriptEnabled = true, fragment = "") {
  const page = await browser.newPage({
    viewport: { width, height: 850 },
    javaScriptEnabled,
  });
  page.setDefaultTimeout(3500);
  page.on("pageerror", (e) => problems.push(e.message));
  await page.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.origin !== "http://localhost") {
      problems.push(u.origin);
      return route.abort();
    }
    const f = path.join(root, u.pathname);
    const file = fs.existsSync(f) && fs.statSync(f).isFile() ? f : f + ".html";
    return file.startsWith(root + "/") && fs.existsSync(file)
      ? route.fulfill({ path: file })
      : route.fulfill({ status: 404, body: "missing" });
  });
  await page.goto("http://localhost/guide" + fragment);
  return page;
}
try {
  const basic = await open(360, false, "#preview-C13");
  await basic.locator("#preview-C13 summary").click();
  assert.equal(await basic.locator("#preview-C13 li:visible").count(), 3);
  assert.equal(await basic.locator("#recovery input:visible").count(), 0);
  await basic.close();
  for (const width of [360, 1440]) {
    const p = await open(width);
    const v = p.getByLabel("My version");
    await v.waitFor();
    const title = p.locator("article div[tabindex] h2");
    const box = p.locator("ol input");
    const links = p.locator('nav[aria-label="Tasks"] a');

    const storage = p.locator("details").filter({ hasText: "Help me choose" });
    await storage.locator("summary").click();
    for (const [i, destination] of [
      "store-B01",
      "store-S08",
      "preview-B05",
      "preview-C02",
    ].entries()) {
      await storage.getByRole("radio").nth(i).check();
      const shortcut = storage.locator("a");
      assert.equal(await shortcut.getAttribute("href"), "#" + destination);
      await shortcut.click();
      await p
        .locator('a[aria-current=step][href="#' + destination + '"]')
        .waitFor();
    }
    await storage.locator("summary").click();
    let count = 0;
    for (const ver of ["store", "mobile", "preview"]) {
      await v.selectOption(ver);
      for (let i = 0; i < (await links.count()); i++) {
        const link = links.nth(i);
        const name = await link.innerText();
        await link.click();
        assert.equal(await title.innerText(), name);
        assert.equal(await box.count(), 3);
        assert.equal(await p.locator("ol input:checked").count(), 0);
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await box.first().check();
        count++;
      }
    }
    assert.equal(count, 61);
    await box.nth(1).check();
    await box.nth(2).check();
    await p.getByText("Checklist complete").waitFor();
    await p.getByText("Reset steps").click();
    assert.equal(await p.locator("ol input:checked").count(), 0);
    const search = p.getByLabel("Find a task");
    await search.fill("nonsense-query");
    assert.equal(await links.count(), 0);
    await search.fill("alias");
    await search.press("Tab");
    await p.keyboard.press("Tab");
    await p.keyboard.press("Enter");
    assert.match(await title.innerText(), /account ID/);
    await v.selectOption("legacy");
    assert.equal(
      await p
        .getByRole("navigation", { name: "Wallet guide" })
        .locator("a")
        .count(),
      6,
    );
    for (const href of await p
      .getByRole("navigation", { name: "Wallet guide" })
      .locator("a")
      .evaluateAll((items) => items.map((item) => item.getAttribute("href")))) {
      const [page, anchor] = href.split("#");
      assert.equal(page, "/docs");
      assert.ok(
        fs
          .readFileSync(path.join(root, "docs.html"), "utf8")
          .includes('id="' + anchor + '"'),
      );
    }
    const lab = p.locator("#recovery");
    const result = lab.locator("h3");
    const option = (k) => lab.locator("input").nth(k);
    await option(0).uncheck();
    assert.match(await result.innerText(), /original key/);
    await option(1).check();
    assert.match(await result.innerText(), /Save the key/);
    await option(0).check();
    await option(3).uncheck();
    assert.match(await result.innerText(), /another copy/);
    await option(3).check();
    await option(2).uncheck();
    assert.match(await result.innerText(), /storage access/);
    await lab.locator("select").selectOption("s3");
    await option(4).uncheck();
    assert.match(await result.innerText(), /how recent/);
    await option(2).uncheck();
    await option(5).check();
    assert.match(await result.innerText(), /both files/);
    await lab.locator("a").click();
    await p
      .getByText("Restore all connections after device loss", { exact: true })
      .last()
      .waitFor();
    assert.match(await title.innerText(), /Restore all connections/);
    await p.reload();
    await v.waitFor();
    await p.locator("h2", { hasText: "Restore all connections" }).waitFor();
    await lab.getByText("Reset scenario").click();
    assert.match(await result.innerText(), /GitHub/);

    for (const [provider, n] of [
      ["github", 4],
      ["next", 6],
      ["s3", 6],
    ]) {
      await lab.locator("select").selectOption(provider);
      const total = await lab.evaluate((container, n) => {
        const boxes = Array.from(container.querySelectorAll("input"));
        if (boxes.length !== n) throw Error("Unexpected options");
        for (let mask = 0; mask < 2 ** n; mask++) {
          boxes.forEach((box, i) => {
            if (box.checked !== Boolean(mask & (1 << i))) box.click();
          });
          const [key, browser, access, records, receipt, connections] =
            boxes.map((b) => b.checked);
          const expected = !key
            ? browser
              ? "Save the key"
              : "Find the original"
            : !records
              ? "Locate another"
              : connections
                ? "Review both"
                : !access
                  ? "Restore storage"
                  : receipt === false
                    ? "Check how recent"
                    : "Try restoring";
          if (!container.querySelector("h3").innerText.startsWith(expected))
            throw Error("Recovery outcome " + mask + " " + expected);
        }
        return 2 ** n;
      }, n);
      assert.equal(total, 2 ** n);
    }
    const history = p.locator("#history");
    for (let i = 0; i < 4; i++) await history.getByRole("button").click();
    const state = history.locator("h3");
    assert.match(await state.innerText(), /Restore from the group/);
    for (const [value, expected] of [
      ["group", /Rebuild/],
      ["missing", /protect/],
      ["older", /checkpoint/],
    ]) {
      await history.locator("select").last().selectOption(value);
      assert.match(await state.innerText(), expected);
    }
    await history.getByRole("button").click();
    assert.equal(await history.locator("select").count(), 1);
    await p.goto("http://localhost/guide#history");
    await history.locator("select").first().selectOption("5");
    assert.equal(await history.locator("select").count(), 2);
    console.log(
      width,
      count,
      "task links, 6 wallet anchors, 4 storage choices, 144 recovery combinations, history, keyboard, deep link and reset passed",
    );
    await p.close();
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
}
