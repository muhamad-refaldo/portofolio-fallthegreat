import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const hero = fs.readFileSync(path.join(root, "src/components/sections/HeroSection.tsx"), "utf8");
const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");

assert.ok(hero.includes('srcSet="/images/hero-tree-mobile-left.webp"'), "mobile left tree asset missing");
assert.ok(hero.includes('srcSet="/images/hero-tree-mobile-right.webp"'), "mobile right tree asset missing");
assert.ok(hero.includes("/images/hero-trees-left.webp"), "desktop left tree asset missing");
assert.ok(hero.includes("/images/hero-trees-right.webp"), "desktop right tree asset missing");
assert.ok(!hero.includes("hero-trees-mobile-raw.jpg"), "raw mobile tree still referenced");

const mobileMedia = css.match(/@media \(max-width: 767px\) \{([\s\S]*?)\n\}/)?.[1] ?? "";
assert.ok(mobileMedia.length > 0, "mobile hero media block missing");
assert.ok(!mobileMedia.includes("mask-image"), "mobile tree mask must be removed");
assert.ok(!mobileMedia.includes("clip-path"), "mobile tree clip must be removed");
assert.ok(mobileMedia.includes("width: 50%"), "mobile tree half-width missing");
assert.ok(mobileMedia.includes("object-position: left center"), "mobile left object-position missing");
assert.ok(mobileMedia.includes("object-position: right center"), "mobile right object-position missing");
assert.ok(css.includes("hero-opening__copy-exit"), "mobile hero copy exit fade missing");

for (const asset of ["hero-tree-mobile-left.webp", "hero-tree-mobile-right.webp"]) {
  assert.ok(fs.existsSync(path.join(root, "public/images", asset)), `missing mobile tree asset: ${asset}`);
}
assert.ok(!fs.existsSync(path.join(root, "public/images/hero-trees-mobile-raw.jpg")), "raw mobile tree asset remains");

console.log("mobile tree checks passed");
