import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
const read = (file) =>
  readFileSync(new URL("../" + file, import.meta.url), "utf8");
const tasks = JSON.parse(read("src/app/guide/tasks.json"));
test("all active journey IDs have directions, and the deferred provider stays out", () => {
  const ends = {
    A: 12,
    B: 15,
    C: 16,
    D: 15,
    E: 12,
    F: 5,
    G: 11,
    M: 6,
    S: 8,
  };
  const expected = Object.entries(ends)
    .flatMap(([letter, n]) =>
      Array.from(
        { length: n },
        (_, i) => letter + String(i + 1).padStart(2, "0"),
      ),
    )
    .filter((id) => id !== "B06");
  assert.deepEqual(tasks.flatMap((t) => t.ids).sort(), expected.sort());
  for (const task of tasks) {
    assert.ok(
      task.title &&
        task.steps.length === 3 &&
        task.steps.every((step) => step.trim()),
    );
  }
});
test("walkthroughs are readable in the static export and each link has a single target", () => {
  const html = read("out/guide.html");
  for (const task of tasks) {
    const id = task.ids[0];
    const version =
      id.startsWith("M") || id === "F05"
        ? "mobile"
        : id.startsWith("S")
          ? "store"
          : "preview";
    const fragment = 'id="' + version + "-" + id + '"';
    assert.equal(html.split(fragment).length, 2, task.title);
    assert.ok(html.includes(task.title), task.title);
  }
  assert.doesNotMatch(html, /Google Drive|native helper|\bCLI\b/i);
});

test("the three Chromium extension versions are grouped separately from mobile", () => {
  const html = read("out/guide.html");
  const manuals = html.match(
    /<nav aria-label="Chromium extension guides">([\s\S]*?)<\/nav>/,
  )?.[1];
  assert.ok(manuals);
  assert.match(manuals, /href="\/preview">Version 0\.5\.0/);
  assert.match(manuals, /href="\/docs">Version 0\.2\.0/);
  assert.match(
    manuals,
    /href="\/next-release">Version 0\.7\.0 · Unreleased preview/,
  );
  assert.doesNotMatch(manuals, /mobile|desktop|wallet/i);
});
