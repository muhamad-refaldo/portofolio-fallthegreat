import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const header = fs.readFileSync(path.join(root, "src/components/layout/PaperHeader.tsx"), "utf8");
const css = fs.readFileSync(path.join(root, "src/app/globals.css"), "utf8");

assert.ok(header.includes('pill-nav'), "pill nav container missing");
assert.ok(header.includes('pill-nav-item'), "pill nav item missing");
assert.ok(header.includes('pill-nav-active'), "pill nav active state missing");
assert.ok(css.includes('.pill-nav'), "pill nav styles missing");
assert.ok(css.includes('.pill-nav-item:hover'), "pill nav hover styles missing");
assert.ok(css.includes('[data-theme="chalk"] .pill-nav'), "dark pill nav styles missing");

assert.ok(!css.includes('.pill-nav:hover .pill-nav-item'), "nav hover still affects all items");
assert.ok(css.includes('.pill-nav-item:hover:not(.pill-nav-active)'), "single nav item hover missing");
assert.ok(css.includes('.header-bar.compact'), "compact outer pill removal missing");
assert.ok(header.includes('header-tool-btn'), "header tool hover class missing");
assert.ok(header.includes('navStage === "compact"'), "compact stage branch missing");
assert.ok(!header.includes('style={{ color: active ?'), "nav inline color still overrides theme styles");

assert.ok(css.includes('.pill-nav-item.compact-item'), "compact mobile nav item sizing missing");
assert.ok(css.includes('.pill-nav.compact-nav'), "compact mobile nav container sizing missing");
assert.ok(header.includes('max-w-[calc(100vw_-_16px)]'), "compact pill viewport cap missing");
assert.ok(!header.includes('compact-nav w-fit max-w-full'), "compact pill still capped at parent width");
assert.ok(css.includes('@media (max-width: 639px)'), "compact mobile breakpoint missing");
assert.ok(css.includes('padding: 6px 5px'), "compact mobile item padding missing");
assert.ok(css.includes('font-size: 9px'), "compact mobile font size missing");
assert.ok(css.includes('gap: 1px'), "compact mobile gap missing");

assert.ok(!header.includes("compact-nav flex w-full"), "compact pill still stretches full width");
assert.ok(header.includes("w-fit"), "compact pill must shrink-wrap its items");

assert.ok(header.includes("compact-nav flex w-fit"), "compact pill must stay shrink-wrapped");
assert.ok(header.includes("lg:grid lg:grid-cols-[1fr_auto_1fr]"), "desktop header must use a centred 3-column grid");
assert.ok(header.includes("justify-self-center"), "nav pill must centre itself in the middle column");
assert.ok(header.includes("justify-self-start") && header.includes("justify-self-end"), "brand and tools must pin to the outer columns");
assert.ok(!header.includes("lg:flex items-center justify-between"), "flex justify-between header no longer centres the pill");

console.log("pill nav checks passed");
