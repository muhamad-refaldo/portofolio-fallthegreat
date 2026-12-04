import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

const dictionary = read("src/data/dictionary.ts");
const shell = read("src/components/site/PortfolioShell.tsx");
const page = read("src/app/page.tsx");
const portal = read("src/components/sections/PortfolioPortalTransition.tsx");
const section = read("src/components/sections/PortfolioSection.tsx");
const story = read("src/components/sections/StorySection.tsx");
const deck = read("src/components/sections/story/AboutFolderDeck.tsx");
const projects = read("src/data/projects.ts");
const css = read("src/app/globals.css");

// nav must be exactly 4 entries per language
for (const block of dictionary.matchAll(/\r?\n  nav: \[([\s\S]*?)\r?\n  \],/g)) {
  assert.equal((block[1].match(/\{ id: /g) ?? []).length, 4, "nav must have exactly 4 items");
}
for (const id of ["cover", "story", "portfolio", "postcard"]) {
  assert.ok(dictionary.includes(`{ id: "${id}",`), `nav item missing: ${id}`);
}
assert.ok(!dictionary.includes('{ id: "works",') && !dictionary.includes('{ id: "sketchpad",'), "old nav ids remain");
for (const key of ["portalLabel", "portalHint", "detail", "divider", "railPrev", "railNext"]) {
  assert.equal((dictionary.match(new RegExp(`${key}:`, "g")) ?? []).length, 2, `${key} needs EN and ID`);
}

// portal: SVG viewBox zoom, no CSS scale
for (const token of ["const START = 0.16", "const END = 0.66", "const HIDE_AT = 0.74", "const MIN_VIEW_W = 5", "const LERP = 0.09", "const WORD_WIDTH = 1400", "const CANVAS_W = 1920", "const CENTER_X = CANVAS_W / 2"]) {
  assert.ok(portal.includes(token), `portal constant missing: ${token}`);
}
assert.ok(!portal.includes("style.transform = `scale("), "portal word must not use a CSS scale transform");
assert.ok(portal.includes('"viewBox",'), "portal must drive viewBox instead of scale");
assert.ok(portal.includes("<svg") && portal.includes('role="presentation"'), "portal word must live in SVG");
assert.ok(portal.includes("textAnchor=\"middle\"") && portal.includes("<tspan ref={stemRef}>F</tspan>"), "portal SVG glyph measurement missing");
assert.ok(portal.includes("getBBox()") && portal.includes("stemBox"), "portal must measure the F stem");
assert.ok(!portal.includes("text.setAttribute(\"transform\""), "portal word must not carry a static dx offset");
assert.ok(portal.includes("cx - w / 2"), "portal viewBox must stay centred on the camera");
assert.ok(portal.includes("targetX") && portal.includes("const pan ="), "portal camera must pan to the F stem");
assert.ok(portal.includes("visibleW") && portal.includes("WORD_WIDTH"), "portal word must scale to the visible slice width");

assert.ok(portal.includes("(END - START) * 0.6"), "pan must finish well before the zoom bottoms out");
assert.ok(portal.includes("<tspan ref={stemRef}>F</tspan>"), "portal must target the middle F stem");
assert.ok(portal.includes("barLeft") && portal.includes("barRight") && portal.includes("targetX = (barLeft + barRight) / 2"), "target must sit inside the F bar ink");
assert.ok(portal.includes("fadeRef"), "top blend gradient missing");
assert.ok(portal.includes("minW") && portal.includes("barW * 0.5"), "viewBox must stay inside the stem");
assert.ok(portal.includes("h-[225dvh]"), "portal runway must be 225dvh");
assert.ok(portal.includes("smooth >= HIDE_AT"), "portal stage must hide at the hide mark");
assert.ok(portal.includes("background var(--board-ink)") || portal.includes('solid ? "var(--board-ink)"'), "stage must swap to ink when solid");
assert.ok(portal.includes('stage.style.visibility = hidden ? "hidden"'), "portal stage must hide");
assert.ok(portal.includes("(smooth - 0.08) / 0.14"), "portal hint fade timing missing");
assert.ok(portal.includes("contoursRef"), "contours must dim during the zoom");
assert.ok(portal.includes('data-portal="runway"') && portal.includes("sticky top-0 flex h-[100dvh]"), "portal stage structure changed");
assert.ok(portal.includes("PORT<tspan ref={stemRef}>F</tspan>OLIO"), "portal word composition wrong");
assert.ok(portal.includes('stage.style.pointerEvents = hidden ? "none" : "auto"'), "portal must release pointer events when hidden");

// shell: jump counter + portal in scroll-spy
assert.ok(shell.includes("portfolioJump") && shell.includes("setPortfolioJump((n) => n + 1)"), "jump counter missing");
assert.ok(!shell.includes('document.getElementById("portfolio")?.scrollIntoView'), "openPortfolio should delegate the jump to the section");
assert.ok(shell.includes('[data-portal="runway"]'), "scroll-spy must account for the portal");
assert.ok(shell.includes("list.sort((a, b) => a.top - b.top)"), "scroll-spy must read DOM order");

// section: horizontal rail mechanics
for (const token of [
  'id="portfolio"',
  'role="tablist"',
  'role="tab"',
  "aria-selected",
  'id="portfolio-rail"',
  "portfolio-rail flex flex-nowrap items-stretch gap-6 lg:gap-7",
  "w-[82vw] max-w-[320px] shrink-0 cursor-pointer flex-col",
  "md:w-[295px]",
  "xl:w-[325px]",
  "flex flex-nowrap justify-center gap-2",
  "aspect-[16/9] max-h-[145px]",
  "xl:max-h-[165px]",
  "pt-[72px]",
  "portfolio-divider-chip",
  "translate3d(",
  "1.45",
  "DESKTOP_LERP = 0.065",
  "MOBILE_LERP = 0.08",
  "MOBILE_TRAVEL = 0.72",
  "previewImage",
  "data-portfolio-detail-type",
  "data-portfolio-detail-id",
  "portfolio-divider",
  'data-hook="cert-start"',
  "portfolio-divider",
  'data-hook="cert-start"',
  "disabled = smooth <= 0.02",
  "disabled = smooth >= 0.98",
  "rail.scrollTo({ left: targetRail",
  "window.scrollTo({ top",
]) {
  assert.ok(section.includes(token), `portfolio section missing: ${token}`);
}
assert.ok(css.includes("margin-bottom: -100dvh"), "portal must overlap the portfolio stage");
assert.ok(/background: transparent/.test(css), "portal wrapper must be transparent");
assert.ok(/\.portfolio-portal__stage \{[^}]*background: var\(--board-bg\)/.test(css), "stage must own the contrast board background");
assert.ok(section.includes("LEAD_IN_VH") && section.includes("-top - leadIn"), "rail must hold during crossfade");
assert.ok(section.includes("CONTENT_FADE_FROM") && section.includes("portfolio-content"), "content fade-in missing");
assert.ok(section.includes("leadIn + ratio * travel"), "jumps must skip the lead-in");
assert.ok(!section.includes("Page 03") && !section.includes("Halaman 03"), "portfolio header must not use a page label");

// data: rotating previews with TODO
assert.ok(projects.includes("previewImage?: string"), "Project.previewImage missing");
assert.ok(projects.includes("// TODO: replace with /images/projects/*.webp"), "preview TODO missing");
assert.equal((projects.match(/previewImage: "\/images\/certificates\//g) ?? []).length, 7, "all 7 projects need a preview");

// wiring
assert.ok(page.includes("<PortfolioPortalTransition />") && page.includes("<PortfolioSection />"), "portal or section not mounted");
assert.ok(!page.includes("WorksSection") && !page.includes("SketchpadSection"), "old sections still mounted");
assert.ok(story.includes("onOpenFolder={onOpenFolder}"), "story must forward onOpenFolder");
assert.ok(deck.includes("openPortfolio(target)"), "folder deck must fall back to openPortfolio");

// css
for (const token of [
  ".portfolio-portal {",
  "background: var(--bg)",
  "stroke: var(--board-ink)",
  ".portfolio-rail",
  "scroll-snap-type: x mandatory",
  "width: 130px",
  ".portfolio-arrow",
  ".portfolio-progress",
  ".portfolio-divider",
  ".portfolio-card",
  ".portfolio-backdrop-host",
  ".portfolio-backdrop__far",
  ".portfolio-backdrop__mid",
  ".portfolio-backdrop__watermark",
  ".portfolio-backdrop__glow",
  "var(--font-jakarta)",
  ".contact-backdrop",
  ".contact-backdrop__accent--stamp",
]) {
  assert.ok(css.includes(token), `portfolio CSS missing: ${token}`);
}
assert.ok(css.includes('[data-theme="chalk"] .portfolio-portal {'), "portal board must swap palettes per theme");
assert.ok(css.includes('[data-phase="certificates"]'), "phase accent switch missing");
assert.ok(!/\.portfolio-portal__word[^}]*will-change: transform/.test(css), "portal word must drop will-change: transform");

// backdrops
const pbackdrop = read("src/components/sections/portfolio/PortfolioBackdrop.tsx");
const cbackdrop = read("src/components/sections/contact/ContactBackdrop.tsx");
const postcard = read("src/components/sections/PostcardSection.tsx");
assert.ok(pbackdrop.includes('data-backdrop="portfolio"') && pbackdrop.includes("aria-hidden"), "portfolio backdrop contract missing");
assert.ok(pbackdrop.includes("draft-minor") && pbackdrop.includes("draft-major"), "drafting grid patterns missing");
assert.ok(pbackdrop.includes("var(--bd-accent)") && pbackdrop.includes("var(--bd-ink)"), "backdrop must use theme tokens");
assert.ok(pbackdrop.includes("SELECTED PROJECTS") && pbackdrop.includes("CERTIFIED ARCHIVE"), "watermark words missing");
assert.ok(pbackdrop.includes("portfolio-backdrop__glow"), "cursor glow missing");
assert.ok(section.includes("PortfolioBackdrop") && section.includes("--rail-x") && section.includes("--phase"), "backdrop parallax vars not wired");
assert.ok(section.includes("--mouse-x") && section.includes("--glow-x"), "parallax vars missing");
assert.ok(section.includes("dataset.phase"), "phase dataset missing");
assert.ok(cbackdrop.includes("<canvas") && cbackdrop.includes("IntersectionObserver"), "contact canvas/observer missing");
assert.ok(cbackdrop.includes("requestAnimationFrame") && cbackdrop.includes("SPRING") && cbackdrop.includes("RIPPLE"), "contact physics missing");
assert.ok(cbackdrop.includes("106&deg;50&apos;E"), "contact coordinate accent missing");
assert.ok(cbackdrop.includes("contact-backdrop__accent--stamp") && cbackdrop.includes("contact-backdrop__accent--flight"), "floating postal accents missing");
assert.ok(postcard.includes("ContactBackdrop") && postcard.includes("overflow-hidden"), "contact backdrop not mounted");
assert.ok(postcard.includes('className="relative z-10"'), "postcard content must sit above the backdrop");
assert.ok(!postcard.includes("copy.pageNote"), "page label must be removed from the contact header");


// Tahap 2C — detail dialog + lightbox
const projectModal = read("src/components/sections/portfolio/ProjectDetailModal.tsx");
const lightbox = read("src/components/sections/portfolio/CertificateLightbox.tsx");
for (const token of ["createPortal", 'role="dialog"', 'aria-modal="true"', "aria-labelledby", "AnimatePresence", "ArrowLeft", "ArrowRight", "useDialogLock"]) {
  assert.ok(projectModal.includes(token), `project modal missing: ${token}`);
  assert.ok(lightbox.includes(token), `lightbox missing: ${token}`);
}
const dialogLock = read("src/components/sections/portfolio/useDialogLock.ts");
for (const token of ["body.style.overflow", "preventScroll", "paddingRight", "Escape"]) {
  assert.ok(dialogLock.includes(token), `dialog lock missing: ${token}`);
}
assert.ok(projectModal.includes("project.href") && projectModal.includes("copy.visit") && projectModal.includes("copy.status"), "project CTA/status missing");
assert.ok(lightbox.includes("object-contain") && lightbox.includes("copy.zoomIn") && lightbox.includes("copy.verify"), "lightbox zoom/verify missing");
assert.ok(!lightbox.includes("rotateX") && !lightbox.includes("glare"), "hover tilt must be removed");
assert.ok(section.includes("ProjectModalHost") && section.includes("CertificateLightboxHost"), "dialogs not mounted");
assert.ok(section.includes("setOpenProject(index)") && section.includes("setOpenCert(index)"), "triggers not wired");
assert.ok(section.includes("stepProject") && section.includes("stepCert"), "dialog stepping missing");
assert.equal((dictionary.match(/projectTag:/g) ?? []).length, 2, "modal copy must be bilingual");
for (const key of ["certTag:", "highlights:", "stack:", "visit:", "status:", "prev:", "next:", "close:", "zoomIn:", "zoomFit:", "verify:", "issued:"]) {
  assert.equal((dictionary.match(new RegExp(key, "g")) ?? []).length, 2, `${key} must exist in both languages`);
}
assert.ok(css.includes(".cert-frame"), "certframe styles missing");


// Tahap 2C+ — flip card & certificate copy quality
const certs = read("src/data/certificates.ts");
assert.equal((certs.match(/^  \{/gm) ?? []).length, 12, "certificate count changed");
assert.ok(!certs.includes('"Certified Frontend Developer"'), "Alibaba title not corrected");
assert.ok(certs.includes('"Alibaba Cloud Certified Developer"'), "Alibaba title missing");
assert.ok(!/(^|\s)Al\s/.test(certs) && !/(^|\s)Ul\s/.test(certs), "Al/Ul typos in certificate copy");
for (const field of ["summary", "highlights", "skills"]) {
  assert.equal((certs.match(new RegExp("^    " + field + ":", "gm")) ?? []).length, 12, field + " must exist on all 12 certificates");
}
for (const block of certs.split(/^  \{$/m).slice(1)) {
  const en = block.slice(block.indexOf("en: [") + 5, block.indexOf("id: ["));
  const id = block.slice(block.indexOf("id: ["), block.indexOf("skills:"));
  assert.ok((en.match(/^            "/gm) ?? []).length >= 3, "EN highlights need 3+ points");
  assert.ok((id.match(/^            "/gm) ?? []).length >= 3, "ID highlights need 3+ points");
  assert.ok((block.match(/^    skills: \[.*\],$/m) ?? []).length === 1, "skills array missing");
}
assert.ok(lightbox.includes("aria-pressed={flipped}") && lightbox.includes("copy.flipBack"), "flip button contract missing");
assert.ok(lightbox.includes("cert-flip__face--back") && lightbox.includes("certificate.highlights[lang]"), "flip back face missing");
assert.ok(lightbox.includes('toLowerCase() === "f"'), "keyboard F shortcut missing");
assert.ok(lightbox.includes("certificate.duration"), "duration badge missing");
assert.ok(!lightbox.includes("rotateX") && !lightbox.includes("glare"), "hover tilt must be removed");
assert.ok(!lightbox.includes("onPointerMove"), "pointer tilt handlers must be gone");
assert.ok(lightbox.includes("copy.clickFlip") && lightbox.includes("copy.clickBack"), "flip hints missing");
assert.ok(lightbox.includes('onClick={flip}'), "card click must flip");
assert.equal((dictionary.match(/clickBack:/g) ?? []).length, 2, "flip hint copy must be bilingual");
for (const token of [".cert-flip__inner", "rotateY(180deg)", "backface-visibility: hidden", "perspective: 1400px", ".cert-note__skill", ".cert-flip__hint"]) {
  assert.ok(css.includes(token), "flip CSS missing: " + token);
}
assert.equal((dictionary.match(/flipBack:/g) ?? []).length, 2, "flip labels must be bilingual");

console.log("portfolio checks passed");
