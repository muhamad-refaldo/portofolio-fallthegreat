import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const header = fs.readFileSync(path.join(root, "src/components/layout/PaperHeader.tsx"), "utf8");
const shell = fs.readFileSync(path.join(root, "src/components/site/PortfolioShell.tsx"), "utf8");
const page = fs.readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
const hero = fs.readFileSync(path.join(root, "src/components/sections/HeroSection.tsx"), "utf8");
const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");
const dictionary = fs.readFileSync(path.join(root, "src/data/dictionary.ts"), "utf8");

assert.ok(!/doodle|✎/i.test(header), "doodle control remains in header");
assert.ok(!header.includes("playStudioSound"), "header still imports doodle-only sound helper");
assert.ok(!shell.includes("setDoodleActive") && !shell.includes("clearDoodle"), "doodle state remains in shell");
assert.ok(!page.includes("LiveDoodleCanvas"), "doodle canvas still rendered");
assert.ok(!fs.existsSync(path.join(root, "src/components/layout/LiveDoodleCanvas.tsx")), "doodle canvas file remains");
for (const key of ["doodleOn", "doodleOff", "doodleClear", "doodleBanner", "inkSelect"]) {
  assert.ok(!dictionary.includes(key), `doodle dictionary key remains: ${key}`);
}

assert.ok(header.includes("overflow-hidden") && header.includes("lg:overflow-visible"), "full nav must clip controls but preserve desktop tape");
assert.ok(header.includes("min-w-0 shrink justify-self-start font-serif text-sm font-bold italic"), "full nav wordmark must fit mobile");
assert.ok(header.includes("flex shrink-0 items-center justify-self-end gap-1 sm:gap-2"), "full nav control group spacing missing");
assert.ok(header.includes('data-testid="mobile-menu"'), "mobile menu test hook missing");
assert.ok(header.includes("px-1.5 uppercase sm:px-2"), "locale buttons must use compact padding");
assert.ok(header.includes("px-2 text-sm font-bold sm:px-2.5 lg:hidden"), "hamburger padding missing");

assert.ok(hero.includes("hero-opening__fade h-64 md:h-80"), "hero dissolve height utilities missing");
assert.ok(hero.includes('bg-[var(--bg)]'), "hero section background token missing");
assert.ok(css.includes("color-mix(in srgb, var(--bg) 45%, transparent) 45%, var(--bg) 100%)"), "three-stop dissolve missing");
assert.ok(css.includes("height: 16rem") && css.includes("height: 20rem"), "dissolve height must match utilities");
assert.ok(!css.includes("rgba(6, 7, 10, 0.52)"), "black chalk scrim remains");
const mobileCss = css.match(/@media \(max-width: 767px\) \{([\s\S]*?)\n\}/)?.[1] ?? "";
assert.ok(mobileCss.includes("width: 50%"), "mobile tree half-width missing");
assert.ok(!mobileCss.includes("mask-image"), "mobile tree mask must be removed");
assert.ok(!mobileCss.includes("clip-path"), "mobile tree clip must be removed");
assert.ok(css.includes("margin-top: 0.125rem") && css.includes("margin-top: 0.25rem") && css.includes("margin-top: 0.5rem"), "mobile hero copy spacing missing");
assert.ok(hero.includes('sizes="(max-width: 767px) 50vw, 70vw"'), "mobile tree image sizing missing");
assert.ok(hero.includes("hero-tree-mobile-left.webp") && hero.includes("hero-tree-mobile-right.webp"), "mobile tree assets missing");
assert.ok(hero.includes("hero-opening__copy-exit"), "mobile hero copy exit fade missing");

console.log("ui polish checks passed");
