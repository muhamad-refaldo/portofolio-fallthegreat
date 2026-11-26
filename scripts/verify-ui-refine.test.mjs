import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const header = fs.readFileSync(path.join(root, "src/components/layout/PaperHeader.tsx"), "utf8");
const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
const postcard = fs.readFileSync(path.join(root, "src/components/sections/PostcardSection.tsx"), "utf8");
const airmail = fs.readFileSync(path.join(root, "src/components/interactive/AirmailCard3D.tsx"), "utf8");

assert.ok(header.includes("transition"), "header transition missing");
assert.ok(header.includes("opening-theme-toggle"), "opening theme toggle missing");
assert.ok(header.includes("fixed left-1/2 top-5 -translate-x-1/2"), "centered opening theme toggle missing");
assert.ok(header.includes("AnimatePresence"), "nav stage crossfade missing");
assert.ok(css.includes(".header-bar"), "header animation class missing");
assert.ok(css.includes("cursor:pointer"), "global pointer cursor missing");
assert.ok(!postcard.includes("{copy.backTop}"), "postcard footer arrow remains");

assert.ok(!airmail.includes("Flip 180° ↻"), "airmail flip arrow label remains");
assert.ok(!airmail.includes("↗"), "airmail external-link arrow glyphs remain");
assert.ok(!airmail.includes(">↻</button>"), "airmail standalone flip arrow remains");

console.log("ui refinement checks passed");
