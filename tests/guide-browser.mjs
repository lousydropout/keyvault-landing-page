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
    hasTouch: width <= 360,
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
async function checkSpacing(p, width) {
  const pageGap = width <= 820 ? 44 : 72;
  const groupGap = width <= 820 ? 24 : 32;
  const gap = async (a, b) => {
    const first = await p.locator(a).boundingBox();
    const second = await p.locator(b).boundingBox();
    return Math.round(second.y - first.y - first.height);
  };
  assert.equal(await gap("header", "article > .eyebrow"), pageGap);
  assert.equal(await gap("article > section:last-child", "footer"), pageGap);
  await p.goto("http://localhost/home");
  await p.evaluate(() => document.fonts.ready);
  const rows = await p.locator("footer nav a").evaluateAll((links) =>
    Object.values(
      links.reduce((counts, link) => {
        counts[link.offsetTop] = (counts[link.offsetTop] || 0) + 1;
        return counts;
      }, {}),
    ),
  );
  assert.deepEqual(rows, width <= 640 ? [2, 2, 2, 2] : [4, 4]);
  assert.equal(await p.locator("footer .foot-legal a").count(), 2);
  assert.equal(await gap("#papers h2", "#papers > .textlink"), 16);
  assert.equal(await gap("#papers > .textlink", "#papers .columns"), groupGap);
  await p.goto("http://localhost/next-release");
  assert.equal(await gap("article nav", "article nav + p"), 24);
  assert.equal(await gap("article details", "article details + p"), 24);
}
async function checkNavigation(p, mobile) {
  const nav = p.locator("#navigation");
  const toggle = p.getByLabel("Toggle menu");
  const design = nav.locator("summary", { hasText: "Under the hood" });
  const resources = nav.locator("summary", { hasText: "Resources" });
  const activate = (locator) => (mobile ? locator.tap() : locator.click());
  if (mobile) await activate(toggle);
  await activate(design);
  assert.equal(await nav.locator("details[open] a").count(), 6);
  await activate(resources);
  await nav.locator('a[href="/guide"]').waitFor();
  assert.equal(await nav.locator("details[open] a").count(), 5);
  await resources.press("Tab");
  assert.equal(
    await p.evaluate(() => document.activeElement.getAttribute("href")),
    "/guide",
  );
  await p.keyboard.press("Escape");
  assert.equal(await nav.locator("details[open]").count(), 0);
  assert.equal(
    await resources.evaluate((el) => el === document.activeElement),
    true,
  );
  if (mobile) {
    await p.keyboard.press("Escape");
    assert.equal(await toggle.getAttribute("aria-expanded"), "false");
    await toggle.tap();
  }
  await design.press("Enter");
  await nav.locator('a[href="/how-it-works"]').waitFor();
  await p.mouse.click(2, 825);
  assert.equal(await nav.locator("details[open]").count(), 0);
  if (mobile) assert.equal(await toggle.getAttribute("aria-expanded"), "false");
}
async function checkRoadmap(p) {
  await p.goto("http://localhost/roadmap");
  const topics = p.getByRole("navigation", { name: "Roadmap topics" });
  const visible = p.locator("article > section:visible");
  await topics.waitFor();
  assert.equal(await visible.count(), 0);
  const rows = await topics.locator("a").all();
  assert.equal(rows.length, 3);
  let bottom = 0;
  for (const row of rows) {
    const bounds = await row.boundingBox();
    assert.ok(bounds.y >= bottom);
    bottom = bounds.y + bounds.height;
  }
  async function choose(id) {
    await topics.locator('a[href="#' + id + '"]').click();
    await p.locator("#" + id).waitFor();
    assert.equal(await visible.count(), 1);
    assert.equal(await topics.isVisible(), false);
  }
  await choose("contracts");
  await p.goBack();
  await topics.waitFor();
  await p.goForward();
  await p.locator("#contracts").waitFor();
  assert.equal(await p.locator('a[href^="/guide#preview-H"]').count(), 0);
  await p.locator('a[href="/guide#preview-G05"]').click();
  await p.locator("a[aria-current=step]#preview-G05").waitFor();
  assert.equal(await p.getByLabel("My version").inputValue(), "preview");
  await p.goto("http://localhost/roadmap");
  await choose("messages");
  const quiz = p.getByRole("group", {
    name: "Where should you type out the door code before encrypting?",
  });
  const feedback = p.locator("#messages [role=status]");
  assert.equal(await quiz.getByRole("radio").count(), 2);
  assert.equal(await quiz.locator("input:checked").count(), 0);
  assert.equal(await feedback.textContent(), "");
  await quiz.getByLabel("In a Gmail draft first").check();
  assert.match(await feedback.innerText(), /Try again.*Gmail may have saved/);
  await quiz.getByLabel("In Keyvault first").check();
  assert.match(await feedback.innerText(), /Correct.*encrypted text/);
  await visible.locator('a[href="#topics"]').first().click();
  await choose("contracts");
  const demo = p.locator("#contracts aside");
  const step = (name) =>
    demo.getByRole("button", { name, exact: true }).click();
  const fields = demo.locator("dd");
  for (const network of ["Astar", "Base"]) {
    await demo.getByLabel("Network").selectOption(network);
    for (const mode of ["own", "shared"]) {
      await demo.getByLabel("Destination").selectOption(mode);
      assert.match(await fields.nth(1).innerText(), /No batch/);
      for (const action of [
        "Decline",
        "Confirm and verify",
        "Simulate failure",
        ...(mode === "own" ? ["Try a wrong address"] : []),
      ]) {
        await step("Simulate Push");
        assert.match(
          await fields.nth(1).innerText(),
          mode === "own" ? /Your copy/ : /Shared/,
        );
        assert.match(await fields.nth(2).innerText(), /No public transaction/);
        const broadcast = ["Confirm and verify", "Simulate failure"].includes(
          action,
        );
        if (broadcast) {
          await step("Simulate approval");
          assert.match(await fields.nth(2).innerText(), /Awaiting inclusion/);
        }
        await step(action);
        assert.equal(
          await fields.last().innerText(),
          action === "Confirm and verify" ? "8 → 9 entries" : "8 entries",
        );
        assert.match(
          await fields.nth(2).innerText(),
          broadcast
            ? network === "Astar"
              ? /ASTR/
              : /ETH/
            : /No public transaction/,
        );
        for (const text of (await fields.allInnerTexts()).slice(1))
          assert.doesNotMatch(text, /garden.example|alex|violet-sample/);
        await step("Restart example");
      }
    }
  }
  await visible.locator('a[href="#topics"]').last().click();
  await choose("recovery");
  await p.reload();
  await p.locator("#recovery").waitFor();
  assert.equal(await visible.count(), 1);
  const total = p.getByLabel("Total shares");
  const required = p.getByLabel("Shares required");
  assert.equal(await total.inputValue(), "3");
  assert.equal(await required.inputValue(), "2");
  const example = p.locator("#recovery aside").first();
  const left = await required.boundingBox();
  const right = await total.boundingBox();
  const of = await example.getByText("of", { exact: true }).boundingBox();
  assert.ok(left.x + left.width <= of.x && of.x + of.width <= right.x);
  assert.equal(left.y, right.y);
  const dots = example
    .getByRole("group", { name: "Available points" })
    .getByRole("button");
  const holders = example.getByRole("checkbox");
  await dots.first().click();
  assert.equal(await holders.first().isChecked(), false);
  await holders.first().check();
  assert.equal(await dots.first().getAttribute("aria-pressed"), "true");
  for (let n = 2; n <= 7; n++) {
    await total.selectOption(String(n));
    for (let k = 2; k <= n; k++) {
      await required.selectOption(String(k));
      await example.evaluate(
        (el, { n, k }) => {
          const boxes = Array.from(el.querySelectorAll("input"));
          for (let mask = 0; mask < 2 ** n; mask++) {
            boxes.forEach((box, i) => {
              if (box.checked !== Boolean(mask & (1 << i))) box.click();
            });
            const count = boxes.filter((b) => b.checked).length;
            const paths = el.querySelectorAll("svg g[clip-path] path");
            const points = el.querySelectorAll('svg circle[fill="#fff"]');
            if (
              paths.length !== (count >= k ? 1 : 3) ||
              points.length !== count
            )
              throw Error("Incorrect threshold");
            for (const path of paths) {
              const samples = path
                .getAttribute("d")
                .slice(1)
                .split("L")
                .map((pair) => pair.split(" ").map(Number));
              for (const dot of points) {
                const x = +dot.getAttribute("cx"),
                  y = +dot.getAttribute("cy");
                if (
                  !samples.some(
                    ([a, b]) =>
                      Math.abs(a - x) < 0.01 && Math.abs(b - y) < 0.01,
                  )
                )
                  throw Error("Curve missed share");
              }
            }
          }
        },
        { n, k },
      );
    }
  }
  await total.selectOption("3");
  assert.equal(await required.inputValue(), "3");
  await p.getByText("Reset to 2 of 3").click();
  assert.equal(await required.inputValue(), "2");
  assert.equal(await example.locator("input:checked").count(), 3);
  await total.selectOption("5");
  await required.selectOption("4");
  await holders.nth(1).uncheck();
  await holders.nth(3).uncheck();
  // Keep the real clipboard untouched during tests.
  await p.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          window.demoLink = text;
        },
      },
    });
  });
  const share = example.getByRole("button", { name: "Share demo" });
  await share.click();
  await example.getByText(/Link copied/).waitFor();
  const link = await p.evaluate(() => window.demoLink);
  assert.equal(
    link,
    "http://localhost/roadmap?required=4&available=10101#share-demo",
  );
  await p.goto(link);
  await p.waitForFunction(
    () =>
      document.querySelectorAll("#share-demo input[type=checkbox]").length ===
      5,
  );
  assert.equal(await required.inputValue(), "4");
  assert.deepEqual(
    await holders.evaluateAll((nodes) => nodes.map((n) => n.checked)),
    [true, false, true, false, true],
  );
  assert.equal(await visible.count(), 1);
  await p.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await share.click();
  assert.equal(
    await example.getByLabel("Copy this demo link").inputValue(),
    link,
  );
  await holders.first().uncheck();
  assert.equal(await example.getByLabel("Copy this demo link").count(), 0);
  await p.goto("http://localhost/roadmap?required=7&available=11#share-demo");
  await example.waitFor();
  assert.equal(await total.inputValue(), "3");
  assert.equal(await required.inputValue(), "2");
}

try {
  for (const width of [320, 360, 768, 820, 821, 1280, 1440]) {
    const page = await open(width);
    await page.getByLabel("My version").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await checkSpacing(page, width);
    await page.close();
  }
  const basic = await open(360, false, "#preview-C13");
  await basic.locator("#preview-C13 summary").click();
  assert.equal(await basic.locator("#preview-C13 li:visible").count(), 3);
  assert.equal(await basic.locator("#recovery input:visible").count(), 0);
  assert.match(
    await basic.locator("#preview-C12").textContent(),
    /0.5.0 cannot read/,
  );
  assert.equal(await basic.locator("#scenarios summary:visible").count(), 0);
  await basic.close();
  for (const width of [360, 1440]) {
    const p = await open(width);
    const v = p.getByLabel("My version");
    await v.waitFor();
    assert.equal(await v.inputValue(), "preview");
    await checkNavigation(p, width === 360);
    const title = p.locator("article div[tabindex] h2");
    const box = p.locator("ol input");
    const links = p.locator('nav[aria-label="Tasks"] a');

    const storage = p.locator("details").filter({ hasText: "Help me choose" });
    await storage.locator("summary").click();
    for (const [i, destination] of [
      "preview-B01",
      "preview-G01",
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
        const href = await link.getAttribute("href");
        const content = await p.locator("article div[tabindex]").innerText();
        if (
          [
            "#preview-C11",
            "#preview-C12",
            "#preview-B01",
            "#preview-C08",
          ].includes(href)
        )
          assert.match(content, /0.5.0 cannot read/);
        if (href === "#preview-A10")
          assert.match(content, /Wallet-only contacts disappear/);
        if (href === "#preview-F03")
          assert.match(content, /immediately on file selection/);
        if (href === "#store-B01") assert.doesNotMatch(content, /0.7.0 sync/);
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
    assert.equal(count, 58);
    await box.nth(1).check();
    await box.nth(2).check();
    await p.getByText("Checklist complete").waitFor();
    await p.getByText("Reset steps").click();
    assert.equal(await p.locator("ol input:checked").count(), 0);
    const search = p.getByLabel("Find a task");
    await search.fill("nonsense-query");
    assert.equal(await links.count(), 0);
    assert.match(await title.innerText(), /No matching instructions/);
    await search.fill("alias");
    await search.press("Tab");
    await p.keyboard.press("Tab");
    await p.keyboard.press("Enter");
    assert.match(await title.innerText(), /account ID/);
    await v.selectOption("legacy");
    assert.equal(
      await p
        .getByRole("navigation", { name: "Extension 0.2.0 guide" })
        .locator("a")
        .count(),
      6,
    );
    for (const href of await p
      .getByRole("navigation", { name: "Extension 0.2.0 guide" })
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

    assert.equal(await lab.locator("select").inputValue(), "next");
    await lab.locator("select").selectOption("github");
    // Exercise the same fragment while its anchor has been filtered out.
    await lab.locator("a").click();
    await p.locator('a[aria-current=step][href="#store-S05"]').waitFor();
    await search.fill("passkey");
    assert.equal(await p.locator("#store-S05").count(), 0);
    await lab.locator("a").press("Enter");
    await p.waitForFunction(() =>
      document.activeElement?.matches("article div[tabindex]"),
    );
    assert.equal(await search.inputValue(), "");
    assert.match(await title.innerText(), /Recover GitHub/);

    for (const [provider, off, on, heading, href] of [
      ["next", [], [], /GitHub/, "preview-C12"],
      [
        "next",
        ["separate credentials for"],
        ["connections file"],
        /both files/,
        "preview-C11",
      ],
      ["next", ["Every backup"], ["connections file"], /GitHub/, "preview-C12"],
      [
        "next",
        ["primary history"],
        ["connections file", "S3 backup"],
        /surviving/,
        "preview-C13",
      ],
      [
        "next",
        ["primary history"],
        ["connections file"],
        /another copy/,
        "preview-F03",
      ],
      [
        "s3",
        ["separate credentials for", "Every backup"],
        ["connections file"],
        /access/,
        "preview-B11",
      ],
      ["s3", ["original vault key"], ["S3 backup"], /original key/, null],
    ]) {
      await lab.locator("select").selectOption(provider);
      for (const text of on) await lab.getByLabel(text).check();
      for (const text of off) await lab.getByLabel(text).uncheck();
      assert.match(await result.innerText(), heading);
      assert.equal(
        await lab.locator("a").evaluateAll((as) => as[0]?.hash ?? null),
        href ? "#" + href : null,
      );
    }
    // Check safety properties across all reachable combinations independently of the recommendation text.
    for (const provider of ["github", "next", "s3"]) {
      await lab.locator("select").selectOption(provider);
      const total = await lab.evaluate((el, legacy) => {
        let count = 0;
        const toggle = (i, value) => {
          const box = el.querySelectorAll("input")[i];
          if (box.checked !== value) box.click();
        };
        for (let m = 0; m < (legacy ? 16 : 256); m++) {
          const has = (i) => Boolean(m & (1 << i));
          if (!has(5) && has(6)) continue;
          for (let i = 0; i < (legacy ? 4 : 6); i++) toggle(i, has(i));
          if (!legacy) {
            if (has(5)) toggle(6, has(6));
            toggle(has(5) ? 7 : 6, has(7));
          }
          const hash = el.querySelector("a")?.hash;
          if (!has(0) && !has(1) && hash) throw Error("Missing key");
          if (hash === "#preview-C11" && ![0, 3, 5, 6].every(has))
            throw Error("Incomplete destination checks");
          if (
            ["#preview-C12", "#store-S05"].includes(hash) &&
            ![0, 2, 3].every(has)
          )
            throw Error("Inaccessible primary");
          if (
            hash === "#preview-C13" &&
            !(has(0) && (has(7) || (has(2) && has(3))))
          )
            throw Error("Inaccessible S3");
          count++;
        }
        return count;
      }, provider === "github");
      assert.equal(total, provider === "github" ? 16 : 192);
    }

    const scenarios = p.locator("#scenarios");
    const [exposure, changes, files] = await scenarios.locator("details").all();
    for (const panel of [exposure, changes, files])
      await panel.locator("summary").click();
    assert.deepEqual(await exposure.locator("label").allInnerTexts(), [
      "Stored encrypted records",
      "Encrypted connections file",
      "Downloaded vault key",
      "Unlocked Keyvault session",
    ]);
    const connections = exposure.getByLabel("Encrypted connections file");
    await connections.check();
    assert.match(await exposure.locator("h3").innerText(), /remain encrypted/);
    await connections.uncheck();
    await exposure.getByLabel("Downloaded vault key").check();
    assert.match(await exposure.locator("h3").innerText(), /exposed/);
    await exposure.getByLabel("Stored encrypted records").uncheck();
    assert.match(await exposure.locator("h3").innerText(), /needs protection/);
    await exposure.getByLabel("Encrypted connections").check();
    assert.match(await exposure.locator("h3").innerText(), /exposed/);
    await exposure.getByLabel("Unlocked").check();
    assert.match(await exposure.locator("h3").innerText(), /open vault/);
    const outcome = changes.locator("h3");
    assert.match(await outcome.innerText(), /choose which version/);
    const decision = changes.getByRole("status");
    for (const first of ["B", "A"]) {
      await changes.getByLabel("First to sync").selectOption(first);
      for (const deletion of [false, true]) {
        await changes.getByLabel("Browser A").selectOption(String(deletion));
        assert.match(await decision.innerText(), /try both/);
        for (const local of [true, false]) {
          await changes
            .getByLabel(local ? "Keep this device" : "Keep GitHub version")
            .check();
          const keepA = (first === "B") === local;
          assert.match(
            await decision.innerText(),
            deletion
              ? keepA
                ? /login is deleted/
                : /login survives/
              : keepA
                ? /new password survives/
                : /old password/,
          );
        }
      }
    }
    async function openFromStore(panel, id) {
      await v.selectOption("store");
      await panel.locator("a").click();
      await p
        .locator('a[aria-current="step"][href="#preview-' + id + '"]')
        .waitFor();
      await p.waitForFunction(() =>
        document.activeElement?.matches("article div[tabindex]"),
      );
      assert.equal(await v.inputValue(), "preview");
      assert.equal(
        await title.innerText(),
        await p.locator("a[aria-current=step]").innerText(),
      );
      const bounds = await title.boundingBox();
      assert.ok(bounds.y > 0 && bounds.y < 850, "Visible task title " + id);
    }
    await openFromStore(changes, "B10");
    await changes.getByLabel("Storage").selectOption("chain");
    await openFromStore(changes, "G07");
    assert.match(await outcome.innerText(), /returns/);
    await changes.getByLabel("Browser B").selectOption("tie");
    assert.match(await outcome.innerText(), /returns/);
    await changes.getByLabel("First to sync").selectOption("B");
    assert.match(await outcome.innerText(), /stays deleted/);
    await changes.getByLabel("Browser A").selectOption("false");
    assert.match(await outcome.innerText(), /A’s version/);
    await changes.getByLabel("Browser B").selectOption("later");
    assert.match(await outcome.innerText(), /B’s version/);
    await changes.getByLabel("Browser B").selectOption("earlier");
    assert.match(await outcome.innerText(), /A’s version/);
    await changes.getByLabel("Second write").check();
    assert.match(await outcome.innerText(), /pending/);
    for (const [i, expected] of [
      /immediately/,
      /No login records/,
      /every destination/,
      /known revision/,
      /Anyone/,
      /backup only/,
      /Code generators only/,
    ].entries()) {
      await files.locator("select").selectOption(String(i));
      assert.match(await files.locator("[role=status]").innerText(), expected);
      await openFromStore(
        files,
        ["F03", "C01", "C11", "C01", "F03", "F05", "E06"][i],
      );
    }
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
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
    await checkRoadmap(p);
    console.log(
      width,
      count,
      "task links, 6 legacy extension anchors, 4 storage choices, 400 recovery combinations, exposure, conflicts, exports, history, roadmap, keyboard, deep link and reset passed",
    );
    await p.close();
  }
  assert.deepEqual(problems, []);
} finally {
  await browser.close();
}
