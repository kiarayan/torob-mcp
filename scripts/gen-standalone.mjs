import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// A downloadable copy of the site, built from the same two files the server
// serves - so a person who only wants the page does not need Node, a Worker or
// a GitHub account.
//
//   node scripts/gen-standalone.mjs
//
// What changes from landing/ and why:
//   index.html     "/doran-400.woff2" becomes "./doran-400.woff2", so the folder
//                  opens from disk. The @font-face urls and the apple-touch-icon
//                  are the only root-absolute asset paths in the page; every
//                  other "/..." is a link into the service (/, /mcp, /health) and
//                  is meant to stay absolute.
//   mcp.html       the same two rewrites.
//   og.png         lifted out of src/og-image.ts, the base64 the Worker already
//                  answers GET /og.png with, so the two cannot disagree.
//   fonts          copied from assets/.
//
// The output is ordinary source you can read, not a build artifact: it is
// committed, so it can be downloaded from GitHub as well as from a clone.
var root = join(dirname(fileURLToPath(import.meta.url)), "..");
var out = join(root, "landing", "standalone");

var FONT_WEIGHTS = [400, 500, 700, 800];

function toStandalone(name) {
  var html = readFileSync(join(root, "landing", name), "utf8");
  html = html.replace(/src: url\("\/doran-(\d{3})\.woff2"\)/g, 'src: url("./doran-$1.woff2")');
  html = html.replace(
    /<link rel="apple-touch-icon" href="\/og\.png">/,
    '<link rel="apple-touch-icon" href="./og.png">'
  );
  return html;
}

// The og image is a base64 constant in the Worker's build; read it from there.
function ogPng() {
  var src = readFileSync(join(root, "src", "og-image.ts"), "utf8");
  var chunks = [];
  var re = /'([A-Za-z0-9+/=]+)'/g;
  var m;
  while ((m = re.exec(src)) !== null) chunks.push(m[1]);
  if (chunks.length === 0) throw new Error("no base64 found in src/og-image.ts");
  var bytes = Buffer.from(chunks.join(""), "base64");
  if (bytes.length < 1000) throw new Error("the og image decoded to " + bytes.length + " bytes");
  return bytes;
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

writeFileSync(join(out, "index.html"), toStandalone("torob-landing-preview.html"));
writeFileSync(join(out, "mcp.html"), toStandalone("torob-mcp-page.html"));
writeFileSync(join(out, "og.png"), ogPng());
for (var i = 0; i < FONT_WEIGHTS.length; i++) {
  var w = FONT_WEIGHTS[i];
  copyFileSync(join(root, "assets", "doran-" + w + ".woff2"), join(out, "doran-" + w + ".woff2"));
}

// A short README next to the files, so the folder explains itself where it is
// downloaded, not only in this script.
writeFileSync(
  join(out, "README.md"),
  [
    "# The site, as files",
    "",
    "Generated from `../torob-landing-preview.html` and `../torob-mcp-page.html` by",
    "`node scripts/gen-standalone.mjs`. Edit those, then regenerate - do not edit here.",
    "",
    "`index.html` is the landing page, `mcp.html` the connect page. Both are one",
    "document each: the styles and the script are inline, and the only files they",
    "need are the four fonts and `og.png`, all in this folder. Font urls were made",
    "relative so the folder opens straight from disk - unzip it and double-click",
    "`index.html`.",
    "",
    "The two live numbers on the page (the service version and the GitHub stars) are",
    "fetched from `https://torob-mcp.mmdju3.workers.dev/health` and `api.github.com`,",
    "so they need a network connection; without one the page still renders and shows",
    "a dash.",
    "",
    "Served by the project instead? `GET /` answers this same HTML, `/mcp` the other.",
    "",
  ].join("\n")
);

// One file to hand over, in build/ (gitignored - an archive is an artifact, the
// folder above is the source). zip is not a Node builtin, so its absence is not
// a failure: the folder is the deliverable either way.
var zipPath = join(root, "build", "torob-mcp-landing.zip");
mkdirSync(join(root, "build"), { recursive: true });
try {
  rmSync(zipPath, { force: true });
  execFileSync("zip", ["-qr", zipPath, "index.html", "mcp.html", "og.png", "README.md",
    "doran-400.woff2", "doran-500.woff2", "doran-700.woff2", "doran-800.woff2"], { cwd: out });
  console.log("build/torob-mcp-landing.zip written");
} catch (e) {
  console.log("zip not written (" + (e && e.message ? e.message.split("\n")[0] : e) + ") - the folder is complete on its own");
}

var bytes = execFileSync("du", ["-sk", out], { encoding: "utf8" }).split("\t")[0];
console.log("landing/standalone written, " + bytes + "KB");
