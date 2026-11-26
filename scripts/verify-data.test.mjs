import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const certificates = fs.readFileSync(path.join(root, "src/data/certificates.ts"), "utf8");
const projects = fs.readFileSync(path.join(root, "src/data/projects.ts"), "utf8");
const dictionary = fs.readFileSync(path.join(root, "src/data/dictionary.ts"), "utf8");
const tsconfig = fs.readFileSync(path.join(root, "tsconfig.json"), "utf8");

const imagePaths = [...certificates.matchAll(/image: "([^"]+)"/g)].map((match) => match[1]);
assert.equal(imagePaths.length, 12, "expected 12 certificate entries");
for (const image of imagePaths) {
  assert.ok(fs.existsSync(path.join(root, "public", image)), `missing certificate asset: ${image}`);
}
assert.ok(fs.existsSync(path.join(root, "public/images/refaldo-portrait.webp")), "missing portrait asset");
for (const asset of ["hero-salak-light.webp", "hero-salak-dark.webp", "hero-trees-left.webp", "hero-trees-right.webp", "hero-tree-mobile-left.webp", "hero-tree-mobile-right.webp"]) {
  assert.ok(fs.existsSync(path.join(root, "public/images", asset)), `missing hero asset: ${asset}`);
}
assert.ok(!fs.existsSync(path.join(root, "public/images/hero-trees-mobile-raw.jpg")), "raw mobile tree asset remains");
assert.ok(imagePaths.some((image) => image.includes("ms-fabric")), "missing Microsoft Fabric certificate");

assert.ok(projects.includes('id: "mochi-ayu"'), "missing Mochi Ayu project");
assert.ok(projects.includes('id: "refaldo-pos"'), "missing Refaldo POS project");
assert.ok(projects.includes('id: "chess-engine"'), "missing chess engine project");
assert.ok(!projects.includes("FallTheGreat"), "old unverified prototype name leaked into projects");
assert.ok(!dictionary.includes("Universitas Pamulang"), "unverified university claim leaked into dictionary");
assert.ok(!dictionary.includes("Custom Node.js ESM MCP"), "unverified MCP claim leaked into dictionary");
assert.ok(tsconfig.includes('"reference"'), "reference folder is not excluded from TypeScript");

const site = fs.readFileSync(path.join(root, "src/data/site.ts"), "utf8");
const sketchpad = fs.readFileSync(path.join(root, "src/components/sections/SketchpadSection.tsx"), "utf8");
const audio = fs.readFileSync(path.join(root, "src/lib/audio.ts"), "utf8");
const postcard = fs.readFileSync(path.join(root, "src/components/sections/PostcardSection.tsx"), "utf8");

assert.ok(site.includes('version: "3.1.0"'), "site version must be 3.1.0");
assert.ok(!/value:\s*(86|92|76|89)/.test(sketchpad), "old numeric skill meters remain");
assert.ok(dictionary.includes("copyFailed"), "copy failure copy missing");
assert.ok(dictionary.includes("metersNote"), "meter note copy missing");
assert.ok(audio.includes("Promise<boolean>"), "copyTextSafe must return Promise<boolean>");
assert.ok(!postcard.includes('"launched"'), "postcard still claims launched state");

const page = fs.readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
assert.ok(dictionary.includes('label: "Home"'), "Home nav label missing");
assert.ok(dictionary.includes('label: "About"'), "About nav label missing");
assert.ok(dictionary.includes('label: "Projects"'), "Projects nav label missing");
assert.ok(dictionary.includes('label: "Certificates"'), "EN Certificates nav label missing");
assert.ok(dictionary.includes('label: "Sertifikat"'), "ID Sertifikat nav label missing");
assert.ok(!dictionary.includes('themePaper: "Paper"'), "Paper theme label remains");
assert.ok(!dictionary.includes('themeChalk: "Chalk"'), "Chalk theme label remains");
assert.ok(!page.includes("BookmarkDock"), "BookmarkDock still rendered");

const header = fs.readFileSync(path.join(root, "src/components/layout/PaperHeader.tsx"), "utf8");
assert.ok(header.includes('navStage === "compact"'), "compact navbar stage missing");
assert.ok(header.includes('navStage === "full"'), "full navbar stage missing");

console.log("data checks passed");
