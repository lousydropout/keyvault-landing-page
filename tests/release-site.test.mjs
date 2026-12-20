// Run with node --test tests/release-site.test.mjs after STATIC_SITE=1 bun run build.
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import test from "node:test";

const root = new URL("../out/", import.meta.url);
const pages = new Map(
  readdirSync(root, { recursive: true })
    .filter((file) => file.endsWith(".html") && file !== "404.html")
    .map((file) => [
      "/" + file.slice(0, -5),
      readFileSync(new URL(file, root), "utf8"),
    ]),
);

test("Chrome Web Store is the primary 0.7.0 installation with a matching manual ZIP", () => {
  const home = pages.get("/home");
  assert.match(
    home,
    /href="https:\/\/chromewebstore.google.com\/detail\/[^"]+" class="primary"/,
  );
  assert.match(
    home,
    /releases\/download\/v0\.7\.0\/keyvault-chrome-0\.7\.0\.zip" class="textlink"/,
  );
  assert.match(home, /Install from Chrome Web Store/);
  assert.match(
    pages.get("/next-release"),
    /Install Keyvault 0\.7\.0 from the Chrome Web Store/,
  );
  assert.doesNotMatch(
    home,
    /Chrome Web Store · 0\.5\.0|Wait for the automatic update/,
  );
  assert.match(pages.get("/preview"), /Archived 0\.5\.0 ZIP/);
  for (const html of pages.values())
    assert.doesNotMatch(html, /0\.7\.0 preview|unreleased 0\.7\.0/i);
  assert.match(pages.get("/preview"), /blob\/v0\.5\.0\/docs\/guide/);
  assert.match(pages.get("/next-release"), /Restore from\s+connections file/);
  assert.match(pages.get("/reliability"), /No independent audit/i);
});

test("static pages have a single title heading and reachable internal links", () => {
  for (const [page, html] of pages) {
    assert.equal(html.match(/<h1\b/g)?.length, 1, page);
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([/#][^"]*)"/g)) {
      const { pathname, hash } = new URL(href, "https://example.org" + page);
      const target = pathname === "/" ? "/home" : pathname;
      const context = page + " → " + href;
      if (!pages.has(target)) {
        assert.ok(existsSync(new URL("." + target, root)), context);
      } else if (hash) {
        assert.ok(
          pages
            .get(target)
            .includes('id="' + decodeURIComponent(hash.slice(1)) + '"'),
          context,
        );
      }
    }
  }
});

test("public chain guidance separates login confidentiality from wallet authorization", () => {
  const page = pages.get("/roadmap").replace(/\s+/g, " ");
  assert.match(
    page,
    /Forging a wallet signature alone would not unlock your vault/,
  );
  assert.match(page, /Keyvault protects your credentials using AES-256-GCM/);
  assert.match(
    page,
    /encrypted locally using a randomly generated 256-bit key, independently of your wallet and storage provider/,
  );
  assert.match(page, /disrupt recovery/);
  assert.match(page, /public metadata would remain visible/);
  assert.match(page, /href="\/security#impact"/);
});

test("release guidance points to the signed release tag", () => {
  const preview = pages.get("/next-release").replace(/\s+/g, " ");
  assert.match(preview, /even without edits or after restore/);
  assert.match(preview, /cannot restore a fresh profile/);
  const reliability = pages.get("/reliability");
  assert.match(reliability, /commit\/28b4dc8/);
  assert.match(reliability, /signed tag/);
  assert.doesNotMatch(reliability, /9d12419|f94237b|28 packaged files/);
  assert.doesNotMatch(pages.get("/guide"), /preview-H0|Tools → Message keys/);
  assert.match(pages.get("/roadmap"), /Planned after 0.7.0/);
  assert.doesNotMatch(pages.get("/roadmap"), /preview-H0/);
});
