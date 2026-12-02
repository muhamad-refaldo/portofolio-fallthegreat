import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const dictionary = read("src/data/dictionary.ts");
const story = read("src/components/sections/StorySection.tsx");
const portrait = read("src/components/sections/story/PortraitRevealAct.tsx");
const timeline = read("src/components/sections/story/TimelineAct.tsx");
const css = read("src/app/globals.css");
const layout = story + timeline;

const blocks = [...dictionary.matchAll(/\r?\n  story: \{([\s\S]*?)\r?\n  \},\r?\n  (?:portfolio|works):/g)].map((match) => match[1]);
assert.equal(blocks.length, 2, "expected EN and ID story blocks");
for (const block of blocks) {
  for (const token of ["actOne:", "actTwo:", "cvUrl:", "education: [", "experience: ["]) {
    assert.ok(block.includes(token), `story dictionary missing ${token}`);
  }
  for (const stale of ["pageNote:", "tabs:", "ethos:", "washLabel:", "washDraft:", "washFull:", "polaroidCaption:", "polaroidHint:", "calloutRole:", "calloutEdu:", "calloutBiz:"]) {
    assert.ok(!block.includes(stale), `stale story key remains: ${stale}`);
  }
  const education = block.slice(block.indexOf("education: ["), block.indexOf("experience: ["));
  const experience = block.slice(block.indexOf("experience: ["));
  assert.equal((education.match(/title:/g) ?? []).length, 2, "education must contain exactly 2 entries");
  assert.equal((experience.match(/title:/g) ?? []).length, 6, "experience must contain exactly 6 entries");
  for (const token of ["unpam.webp", "arridho.webp", "lazada.webp", "shopee.webp", "pos.webp"]) {
    assert.ok(block.includes(token), `story dictionary missing logo: ${token}`);
  }
}
assert.ok(dictionary.includes("Universitas Pamulang"), "university entry missing");
assert.ok(dictionary.includes('cvUrl: "/cv-muhamad-refaldo.pdf"'), "CV URL missing");
assert.ok(dictionary.includes('View CV'), "EN View CTA missing");
assert.ok(dictionary.includes('Lihat CV'), "ID View CTA missing");
assert.ok(dictionary.includes('View Projects'), "EN projects CTA missing");
assert.ok(dictionary.includes('Lihat Proyek'), "ID projects CTA missing");

for (const token of [
  'data-story-act="portrait"',
  'data-story-act="timeline"',
  "grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_minmax(300px,380px)_1fr]",
  "grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14 lg:items-start",
  "text-center mx-auto",
]) {
  assert.ok(layout.includes(token), `story layout missing: ${token}`);
}
for (const stale of ["TabId", "copy.tabs", "copy.ethos", "PolaroidWash3D", "skills", "copy.pageNote"]) {
  assert.ok(!story.includes(stale), `StorySection still contains: ${stale}`);
}
for (const block of blocks) {
  assert.ok(!block.includes("Page 02") && !block.includes("Halaman 02"), "Page 02 label must be removed from Story copy");
}
assert.ok((portrait.match(/absolute inset-0 h-full w-full object-contain object-bottom/g) ?? []).length === 2, "both layers need identical inset-0 object-contain object-bottom placement");
assert.ok(!portrait.includes("object-cover"), "portrait must not crop with object-cover");
const revealOnly = portrait.slice(0, portrait.indexOf("export function PortraitIntro"));
assert.ok(revealOnly.includes("aspect-[3/4]"), "portrait container must reserve 3:4 canvas space");
assert.ok(revealOnly.includes("width={900}") && revealOnly.includes("height={1200}"), "portrait layers must match 900x1200 3:4 asset dimensions");
for (const stale of ["clipPath", "circle(var(--lens-r)", "story-lens-ring", "rounded-", "shadow-", "overflow-hidden", "border-2"]) {
  assert.ok(!revealOnly.includes(stale), `frameless portrait still contains: ${stale}`);
}
for (const token of ["radial-gradient(circle var(--lens-r)", "--lens-x", "--lens-y", "--lens-r", "0px", "155", "125", "requestAnimationFrame"]) {
  assert.ok(portrait.includes(token), `soft reveal missing: ${token}`);
}
assert.ok(portrait.includes("rgba(0,0,0,1) 70%, rgba(0,0,0,0) 100%"), "Naruto core reveal must be solid to 70%");
assert.ok(portrait.includes("rgba(0,0,0,0) 70%, rgba(0,0,0,1) 100%"), "portrait layer needs complementary inverse mask");
assert.ok(portrait.includes("PORTRAIT_INVERSE_MASK") && portrait.includes('maskImage: active ? PORTRAIT_INVERSE_MASK : "none"'), "inverse mask must switch off when idle");
assert.ok(css.includes(".story-naruto-reveal") && portrait.includes("maskImage: NARUTO_MASK"), "soft radial mask CSS missing");
assert.ok(css.includes(".story-portrait-base") && !css.includes(".story-portrait-base:hover"), "portrait base layer styling missing");
assert.ok(css.includes(".story-portrait-frame") && css.includes("linear-gradient(to bottom, black 85%, transparent 100%)"), "waist fade missing");
assert.ok(!css.includes(".story-lens-ring"), "obsolete lens ring CSS remains");
assert.ok((timeline.match(/object-contain/g) ?? []).length >= 1, "timeline logos need object-contain");
assert.ok(timeline.includes("p-1.5"), "logo badge needs inner padding");
for (const token of ["useWibClock()", 'target="_blank"', 'rel="noopener noreferrer"', 'scrollToSection("works")', "/images/about-portrait.webp", "/images/about-naruto.webp"]) {
  assert.ok(portrait.includes(token) || story.includes(token), `act one missing: ${token}`);
}
for (const token of ["onPointerMove", "onPointerDown", "onPointerLeave", "onKeyDown", "requestAnimationFrame", "touchAction"]) {
  assert.ok(portrait.includes(token), `portrait interaction missing: ${token}`);
}
for (const token of ["overflow-y-auto", "max-h-[360px]", "sm:max-h-[390px]", "data-active", "object-contain", "overflow-x-hidden"]) {
  assert.ok(timeline.includes(token), `timeline missing: ${token}`);
}
assert.ok(css.includes(".story-timeline-scroll") && css.includes("mask-image"), "timeline scroll fade CSS missing");
assert.ok(!fs.existsSync(path.join(root, "src/components/interactive/PolaroidWash3D.tsx")), "obsolete PolaroidWash3D remains");

// Babak 3 — sketchbook folder deck (4 fase: stored → peek → expanded)
const deck = read("src/components/sections/story/AboutFolderDeck.tsx");
assert.ok(story.includes("<AboutFolderDeck"), "folder deck not mounted in StorySection");
for (const block of blocks) {
  assert.ok(block.includes("folderDeck:"), "story dictionary missing folderDeck copy");
  assert.ok(block.includes("projects: { title:") && block.includes("certificates: { title:"), "folderDeck entries incomplete");
  assert.ok(block.includes("action: { projects:") && block.includes("openFolder:") && block.includes("closeFolder:"), "folderDeck action copy incomplete");
}
assert.ok(dictionary.includes("Hover to peek") && dictionary.includes("Arahkan untuk mengintip"), "bilingual folder hint missing");
assert.ok(dictionary.includes('title: "Proyek"') && dictionary.includes('title: "Sertifikat"'), "ID folder titles missing");
assert.ok(dictionary.includes('action: { projects: "Open Projects →"') && dictionary.includes('action: { projects: "Buka Proyek →"'), "folder action labels missing");
for (const token of [
  "PROJECT_FOLDER_PREVIEW_IMAGES",
  "TODO: replace with /images/projects/*.webp screenshots",
  "/images/certificates/ms-azure.webp",
  "/images/certificates/ms-fabric.webp",
  "/images/certificates/javascript-dom.webp",
  "/images/certificates/certified-generatif-ai-muhamad-refaldo.webp",
  "/images/certificates/certified-frontend-alibaba-cloud-muhamad-refaldo.webp",
  "/images/certificates/cloud-ai-dicoding-muhamad-refaldo.webp",
  'onOpenFolder?: (target: FolderTarget) => void',
  "openPortfolio(target)",
  "projects.length",
  "certificates.length",
  'type="button"',
  'data-story-act="folder"',
  "data-sheet",
  "aria-label",
  "object-cover",
  "<article",
  'data-state={expanded ? "expanded" : "stored"}',
  "aria-expanded={expanded}",
  "aria-controls={`folder-panel-${id}`}",
  "tabIndex={expanded ? 0 : -1}",
  'data-entered={entered ? "true" : "false"}',
  "IntersectionObserver",
  "boundingClientRect.top > 0",
  "event.key !== \"Escape\"",
  "pointerdown",
  "contains(event.target as Node)",
  "story-folder-action",
  "data-accent={accent}",
  "•••",
  "setExpanded((current) =>",
]) {
  assert.ok(deck.includes(token), `folder deck missing: ${token}`);
}
assert.ok(!deck.includes('role="button"'), "folder deck must use real buttons");
const folderCard = deck.slice(deck.indexOf("function FolderCard"), deck.indexOf("export function AboutFolderDeck"));
assert.equal((folderCard.match(/<button/g) ?? []).length, 3, "FolderCard needs sheet, toggle, and action buttons");
assert.ok(/<button[\s\S]*?data-sheet=\{SHEET_POSITIONS\[index\]\}/.test(folderCard), "sheet itself must be a button");
assert.ok(folderCard.includes("story-folder-pocket relative flex h-full flex-col justify-end overflow-hidden"), "pocket must clip document bottoms");
assert.ok(folderCard.includes("story-folder-flap absolute inset-x-0 bottom-0 z-20 h-[70%]"), "flap must cover ~70% of the folder body");
assert.ok(deck.includes("grid-cols-1 gap-8 md:grid-cols-2") && deck.includes("max-w-4xl"), "folder deck layout missing");
assert.ok(!/story-folder-stage[^\n]*overflow-hidden/.test(deck), "folder stage must not clip the fan");
for (const token of [
  ".story-folder-sheet",
  ".story-folder-flap",
  "story-sheet-drop",
  '[data-entered="false"]',
  '[data-entered="true"]',
  '[data-state="expanded"]',
  "rotateX(-14deg)",
  "rotateX(-28deg)",
  ".story-folder-pocket",
  "backdrop-filter: blur(4px)",
  ".story-folder-action",
  ".story-folder-action-label",
  "animation: none",
]) {
  assert.ok(css.includes(token), `folder CSS missing: ${token}`);
}
assert.ok(/@media \(prefers-reduced-motion: reduce\) \{\s*\.story-folder-sheet/.test(css), "folder reduced-motion override missing");

console.log("story checks passed");
