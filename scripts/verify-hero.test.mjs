import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const hero = fs.readFileSync(path.join(root, "src/components/sections/HeroSection.tsx"), "utf8");
const shell = fs.readFileSync(path.join(root, "src/components/site/PortfolioShell.tsx"), "utf8");
const header = fs.readFileSync(path.join(root, "src/components/layout/PaperHeader.tsx"), "utf8");
const dictionary = fs.readFileSync(path.join(root, "src/data/dictionary.ts"), "utf8");
const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");

for (const token of [
  'id="cover"',
  "scroll-mt-24",
  'from "next/image"',
  "useScroll",
  "reducedMotion",
  "useMotionValue",
  "MutationObserver",
  "0.45",
  "theme",
  'theme === "chalk"',
  "duration-500",
  "/images/hero-salak-light.webp",
  "/images/hero-salak-dark.webp",
  "/images/hero-trees-left.webp",
  "/images/hero-trees-right.webp",
  "/images/hero-tree-mobile-left.webp",
  "/images/hero-tree-mobile-right.webp",
  "hero-opening__copy-exit",
  "copyY = useTransform(scrollYProgress, [0.55, 0.7], [18, 6])",
  "copy.welcome",
  "copy.scrollHint",
  'scrollToSection("works")',
]) {
  assert.ok(hero.includes(token), `hero missing: ${token}`);
}

for (const token of [
  "site.portrait",
  "KirigamiBook3D",
  "animate-brush-swipe",
  "copy.pageNote",
  "copy.bio",
  "copy.ribbonWords",
  "setHeaderVisible",
]) {
  assert.ok(!hero.includes(token), `hero still contains removed token: ${token}`);
}

const scrollCalls = hero.match(/scrollToSection\(/g) ?? [];
assert.equal(scrollCalls.length, 1, "hero must have exactly one CTA action");

assert.ok(!shell.includes("headerStage"), "old header stage remains");
assert.ok(!shell.includes("setHeaderStage"), "old header stage setter remains");
for (const token of ["navStage", "getBoundingClientRect()", "passive: true", "requestAnimationFrame", "matchMedia", "prefers-reduced-motion: reduce"]) {
  assert.ok(shell.includes(token), `shell missing geometry stage token: ${token}`);
}
assert.ok(!hero.includes("setNavStage"), "hero should not drive the nav stage");
assert.ok(!hero.includes("useMotionValueEvent"), "hero should not publish nav stage from scroll value");
assert.ok(header.includes("ThemeToggle"), "theme toggle missing");
assert.ok(header.includes("opening-theme-toggle"), "opening theme toggle class missing");
assert.ok(header.includes("fixed left-1/2 top-5 -translate-x-1/2"), "opening theme toggle not centered at top");
assert.ok(header.includes("AnimatePresence") && header.includes('mode="wait"'), "full/compact crossfade missing");
for (const stage of ["opening", "full", "compact"]) {
  assert.ok(header.includes(`navStage === "${stage}"`), `header stage branch missing: ${stage}`);
}
assert.ok(!header.includes("aria-hidden={!visible}"), "hidden-header aria gate remains");
assert.ok(!header.includes("inert={!visible}"), "hidden-header inert gate remains");
assert.ok(/Muhamad\s*(?:<[^>]+>\s*)*Refaldo/i.test(header), "full-name wordmark missing");
assert.ok(dictionary.includes('label: "Portfolio"'), "EN portfolio nav label missing");

assert.ok(dictionary.includes('welcome: "Welcome to My Portfolio"'), "EN welcome copy missing");
assert.ok(dictionary.includes('welcome: "Selamat Datang di Portofolio Saya"'), "ID welcome copy missing");
assert.ok(dictionary.includes('name: "Muhamad Refaldo"'), "hero name copy missing");
assert.ok(dictionary.includes('role: "Frontend developer"'), "EN hero role missing");
assert.ok(dictionary.includes('role: "Pengembang frontend"'), "ID hero role missing");
assert.ok(dictionary.includes('ctaPrimary: "Explore work"'), "EN hero CTA missing");
assert.ok(dictionary.includes('ctaPrimary: "Jelajahi karya"'), "ID hero CTA missing");
assert.ok(dictionary.includes("popupOpenBtn"), "popup dictionary keys must remain for KirigamiBook3D");

for (const token of [
  ".hero-opening",
  ".hero-opening__sticky",
  ".hero-opening__trees",
  ".hero-opening__fade",
  ".hero-opening__copy",
  '[data-theme="chalk"] .hero-opening__tree',
  "brightness(0.42) contrast(1.2) saturate(0.7)",
  "top: clamp(7.5rem, 12vh, 9.5rem)",
  "top: clamp(7rem, 14vh, 8.5rem)",
  "right: auto",
  "left: auto",
  "width: 50%",
  "object-position: left center",
  "object-position: right center",
  "--topo-stroke: #1B1E23",
  "--topo-stroke: #F3EFE6",
  "600ms",
  "prefers-reduced-motion",
  "object-fit: cover",
]) {
  assert.ok(css.includes(token), `css missing: ${token}`);
}
assert.ok(!css.includes(".hero-opening__torn"), "torn cut edge remains");
assert.ok(!css.includes(".hero-fullbleed"), "old full-bleed portrait hero styles remain");

const copyBlock = css.match(/\.hero-opening__copy\s*\{([\s\S]*?)\}/)?.[1] ?? "";
assert.ok(copyBlock.length > 0, "hero copy panel CSS missing");
for (const property of ["background:", "box-shadow:", "border:", "border-radius:"]) {
  assert.ok(!copyBlock.includes(property), `hero text still has card property: ${property}`);
}

for (const asset of [
  "hero-salak-light.webp",
  "hero-salak-dark.webp",
  "hero-trees-left.webp",
  "hero-trees-right.webp",
  "hero-tree-mobile-left.webp",
  "hero-tree-mobile-right.webp",
]) {
  assert.ok(fs.existsSync(path.join(root, "public/images", asset)), `missing processed asset: ${asset}`);
}
for (const stale of ["hero-mountain.webp", "hero-mountain-chalk.webp"]) {
  assert.ok(!hero.includes(stale), `hero still references stale asset: ${stale}`);
  assert.ok(!fs.existsSync(path.join(root, "public/images", stale)), `stale public asset remains: ${stale}`);
}
for (const raw of ["hero-mountain-raw.jpg", "hero-mountain-chalk-raw.jpg", "hero-trees-raw.jpg", "hero-trees-mobile-raw.jpg"]) {
  assert.ok(!fs.existsSync(path.join(root, "public/images", raw)), `raw staging asset remains: ${raw}`);
}
for (const source of ["hero-mountain-raw.jpg", "hero-mountain-chalk-raw.jpg"]) {
  assert.ok(!fs.existsSync(path.join(root, "images", source)), `source raw should not be staged: ${source}`);
}
const cropScript = fs.readFileSync(path.join(root, "scripts/crop-hero-mountains.py"), "utf8");
assert.ok(cropScript.includes("CROP_BOX"), "hero crop script must keep an identical crop box");
const page = fs.readFileSync(path.join(root, "src/app/page.tsx"), "utf8");
assert.ok(page.includes("TopographyBackdrop"), "topography backdrop missing");
assert.ok(/min-h-\[28vh\][^"]*md:min-h-\[36vh\]/.test(page), "hero-to-story breathing room missing");
for (const section of ["StorySection", "PortfolioSection", "PortfolioPortalTransition", "PostcardSection"]) {
  assert.ok(fs.existsSync(path.join(root, "src/components/sections", `${section}.tsx`)), `missing section: ${section}`);
}

console.log("hero checks passed");
