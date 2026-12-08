// The landing page shows the project's GitHub face: a GitHub button with a
// live stars badge, and stars/forks tiles in the stats panel fed by the same
// api.github.com fetch. This pins that wiring so a landing regen cannot drop it.
import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../dist/worker.js";

const landing = async () => {
  const res = await worker.fetch(new Request("https://torob-mcp.test/"));
  assert.equal(res.status, 200);
  return res.text();
};

test("the first button links to GitHub and carries a live stars badge", async () => {
  const html = await landing();
  assert.match(html, /href="https:\/\/github\.com\/mmdju\/torob-mcp"/);
  assert.match(html, /id="stars"/);
});

test("the stats panel has live stars and forks tiles", async () => {
  const html = await landing();
  assert.match(html, /id="stStars"/);
  assert.match(html, /id="stForks"/);
});

test("one GitHub fetch feeds the badge and both tiles", async () => {
  const html = await landing();
  assert.match(html, /api\.github\.com\/repos\/mmdju\/torob-mcp/);
  assert.match(html, /stargazers_count/);
  assert.match(html, /forks_count/);
});

// The landing page is the project's shop window, and three things about it must
// not drift: the tool names it advertises are the tools the server really has,
// the live numbers it shows come from the two endpoints the tests already know,
// and it stays a single Persian RTL document with no external script.
import { TOOLS } from "../dist/tools.js";

test("every tool the page lists is a tool the server has, and none is missing", async () => {
  const html = await landing();
  const listed = [...html.matchAll(/<span class="tn">([a-z_]+)<\/span>/g)].map((m) => m[1]);
  assert.equal(new Set(listed).size, listed.length, "a tool is listed twice");
  assert.deepEqual([...listed].sort(), TOOLS.map((t) => t.name).sort());
});

test("the hero's version and the footer's version come from /health", async () => {
  const html = await landing();
  assert.match(html, /torob-mcp\.mmdju3\.workers\.dev\/health/);
  assert.match(html, /id="stVersion"/);
  assert.match(html, /j\.version/);
});

test("the page is one document: Persian, RTL, no external script or stylesheet of its own", async () => {
  const html = await landing();
  assert.match(html, /<html lang="fa" dir="rtl">/);
  assert.match(html, /مقایسه/);
  assert.match(html, /<style>/);
  assert.doesNotMatch(html, /<script[^>]+src=/, "the page must not depend on a script it does not inline");
  assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"[^>]*href="\/(?!doran)/, "no second stylesheet");
});

test("both themes are a first-class state, remembered across visits", async () => {
  const html = await landing();
  assert.match(html, /id="themeB"/);
  assert.match(html, /data-theme/);
  assert.match(html, /localStorage\.setItem\(KEY, theme\)/);
  assert.match(html, /html\[data-theme="dark"\]/);
  assert.match(html, /matchMedia\("\(prefers-color-scheme: light\)"\)/);
});

test("reduced motion is honoured, not just declared", async () => {
  const html = await landing();
  assert.match(html, /prefers-reduced-motion: reduce/);
  assert.match(html, /calm/);
});

// landing/standalone/ is the same site as files: what someone downloads does
// not get to be a different page from what the server answers. It is generated
// (node scripts/gen-standalone.mjs) and committed, so the two can drift; this
// is what notices.
import { readFileSync, readdirSync } from "node:fs";

const standalone = (name) => readFileSync(new URL(`../landing/standalone/${name}`, import.meta.url), "utf8");

test("the downloadable index.html is the served page, with its font urls made relative", async () => {
  const served = await landing();
  const expected = served
    .replace(/src: url\("\/doran-(\d{3})\.woff2"\)/g, 'src: url("./doran-$1.woff2")')
    .replace(/<link rel="apple-touch-icon" href="\/og\.png">/, '<link rel="apple-touch-icon" href="./og.png">');
  assert.equal(standalone("index.html"), expected, "landing/standalone/index.html is stale - run node scripts/gen-standalone.mjs");
});

test("the downloadable folder carries every file the page asks for, and nothing root-absolute", () => {
  const html = standalone("index.html");
  const files = readdirSync(new URL("../landing/standalone/", import.meta.url));
  for (const weight of ["400", "500", "700", "800"]) {
    assert.ok(files.includes(`doran-${weight}.woff2`), `font ${weight} is missing`);
    assert.ok(html.includes(`url("./doran-${weight}.woff2")`), `the page does not point at font ${weight}`);
  }
  assert.ok(files.includes("og.png"), "og.png is missing");
  assert.ok(files.includes("mcp.html"), "the connect page is missing");
  assert.doesNotMatch(html, /url\("\/doran-/, "a font url is still root-absolute: the file will not open from disk");
});
