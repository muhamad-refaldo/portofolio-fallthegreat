---
name: Muhamad Refaldo — Portofolio Kirigami v3
description: Portofolio satu halaman bilingual bergaya buku sketsa tangan dengan panggung 3D untuk proyek dan sertifikat.
colors:
  paper-bg: "#FAF6EE"
  paper-card: "#FFFDF8"
  paper-alt: "#F3EDE0"
  ink: "#1A1817"
  graphite: "#665F58"
  vermilion: "#D94A2B"
  ochre: "#F2B705"
  cobalt: "#2457A7"
  chalk-bg: "#16181D"
  chalk-card: "#1E2128"
  chalk-alt: "#252932"
  chalk-ink: "#F3EFE6"
  chalk-graphite: "#AAA59C"
  chalk-vermilion: "#F0684D"
  chalk-ochre: "#F5C249"
  chalk-cobalt: "#68B0F0"
typography:
  display:
    fontFamily: "Fraunces, Georgia, serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  hand:
    fontFamily: "Caveat, cursive"
    fontSize: "1.125rem"
    fontWeight: 700
rounded:
  card: "15px 19px 16px 18px / 18px 15px 19px 16px"
  button: "12px 15px 13px 14px / 14px 12px 15px 13px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "#FAF6EE"
    rounded: "{rounded.button}"
    padding: "12px 28px"
  button-secondary:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 28px"
  card:
    backgroundColor: "{colors.paper-card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "12px 4px"
---

# Design System: Muhamad Refaldo — Portofolio Kirigami v3

## Overview

**Creative North Star: "The Paper Studio Desk"**

This is an experience portfolio built as a hand-annotated studio desk: warm paper, graphite rules, tactile tape, wax seals, and layered cut-paper objects. The interface behaves like a sketchbook that can be opened, tilted, and rolled rather than a conventional card dashboard. Each section is a "page" in one continuous scroll, with deliberate asymmetry and physical depth.

The visual system has two modes. **Paper** is the default: warm off-white stock, dark ink, red marker accents, ochre highlighter, and blue pen notes. **Chalk** flips the desk to a near-black board with light ink and brighter accents while preserving the same hierarchy and tactile language. Both modes use hard offset shadows, organic borders, and hand-lettered labels; no glossy glass, neon gradients, CLI styling, or command palette.

**Key Characteristics:**
- Hand-drawn editorial sketchbook with 3D kirigami/paper-craft depth.
- Bilingual EN/ID content with Paper/Chalk theme duality.
- Reusable 3D spatial stage for projects and certificates.
- Physical craft primitives: washi tape, pushpin, wax seal, ruled paper, sticky note.
- Motion is sparse, spring-based, and respects reduced-motion preferences.

## Colors

The palette is ink-on-paper with three accents: vermilion for action, ochre for highlight, cobalt for notes and links.

### Primary
- **Vermilion Marker** (`#D94A2B`): Primary CTA, current state, seals, red margin energy. Chalk equivalent is `#F0684D`.
- **Paper Ground** (`#FAF6EE`): Default page background. Chalk equivalent is `#16181D`.

### Secondary
- **Ochre Highlighter** (`#F2B705`): Brush swipe, tape, sticky notes, selected warmth. Chalk equivalent is `#F5C249`.
- **Cobalt Pen** (`#2457A7`): Links, labels, secondary information. Chalk equivalent is `#68B0F0`.

### Neutral
- **Ink** (`#1A1817`): Headings, borders, primary text in Paper mode. Chalk equivalent is `#F3EFE6`.
- **Graphite** (`#665F58`): Body copy and quiet notes in Paper mode. Chalk equivalent is `#AAA59C`.
- **Card Stock** (`#FFFDF8`): Card surfaces in Paper mode. Chalk equivalent is `#1E2128`.
- **Inner Leaf** (`#F3EDE0`): Nested panels and tabs in Paper mode. Chalk equivalent is `#252932`.

**The Three-Ink Rule.** Vermilion acts, ochre highlights, cobalt explains. Do not use all three at equal weight inside one small component.

## Typography

**Display Font:** Fraunces (serif, variable)
**Body Font:** Plus Jakarta Sans (sans-serif)
**Hand Font:** Caveat (handwritten labels and margin notes)

**Character:** Fraunces gives editorial weight to headlines; Plus Jakarta Sans keeps long bilingual copy readable; Caveat supplies the human margin voice. The contrast between the three faces carries the identity.

### Hierarchy
- **Display** (700, `clamp(2.6rem, 6.4vw, 5rem)`, 1.03): Hero headline only, tight tracking.
- **Headline** (700, `2.25rem–3.75rem`, tight): Section titles.
- **Title** (700, `1.25rem–1.5rem`): Project and certificate names.
- **Body** (400, `1rem`, 1.6): Paragraphs, constrained to readable measure.
- **Hand** (700, `1rem–1.5rem`): Notes, page numbers, labels, stamp-like UI text.

**The Hand-Only-for-Notes Rule.** Caveat is for annotations and small labels, never for primary reading copy.

## Layout

Single-page, five sections: `cover`, `story`, `works`, `sketchpad`, `postcard`. Content is centered in a `max-w-6xl` container with responsive side padding. Hero and About use asymmetric 12-column grids on desktop; Works and Sketchpad use generous vertical rhythm; Contact uses a two-column postcard/form composition.

Mobile layout collapses to one column, keeps tap targets at least 44×44px, and clips horizontal overflow at the document root. The spatial stage uses `overflow-hidden` with a reduced `spreadX` so side cards never push the viewport width.

## Elevation & Depth

Depth is physical and tactile. Cards use a hard, zero-blur offset shadow that reads like stacked paper; active 3D cards lift with a larger shadow. Parallax uses `translate3d` layers at low opacity and never competes with content.

### Shadow Vocabulary
- **Paper stack** (`5px 6px 0 var(--shadow-hard)`): resting cards and panels.
- **Lifted sheet** (`11px 15px 0 var(--shadow-hard)`): active stage card or hovered card.
- **Button press** (`4px 4px 0 var(--shadow-hard)` → `2px 2px 0`): tactile feedback on buttons.

**The Stacked-Paper Rule.** Shadows are offset and hard, never blurred halos or neon glow.

## Shapes

Surfaces are slightly irregular, like cut paper: cards use asymmetric border radius (`15px 19px 16px 18px / 18px 15px 19px 16px`) and buttons use a subtler irregular radius. Borders are 2px ink lines. Washi tape uses clipped polygons; wax seals use irregular circular radius; dotted grids and dashed rules supply notebook structure.

## Components

### Buttons
- **Shape:** Organic rounded rectangle (`12px 15px 13px 14px / 14px 12px 15px 13px`), 2px ink border.
- **Primary:** Vermilion fill, paper text, hard offset shadow.
- **Hover / Focus:** Translate `(-2px, -2px)`, larger shadow; focus ring uses cobalt 3px outline.
- **Active:** Translate `(2px, 2px)`, smaller shadow.

### Cards
- **Corner Style:** Asymmetric paper-cut radius.
- **Background:** Card stock or inner leaf, depending on nesting.
- **Shadow Strategy:** Paper stack at rest; lifted sheet when active.
- **Border:** 2px ink.

### Inputs / Fields
- **Style:** Transparent ruled-paper field with dashed bottom border.
- **Focus:** Solid vermilion 2.5px bottom border.
- **Error Feedback:** Inline hand-font message near the field.

### Navigation
- **Style:** Sticky header on torn/washi paper strip, signature `Refaldo.`, squiggly underline for active section.
- **Mobile:** Compact toolbar with hamburger dropdown; bookmark dock at bottom.

### SpatialStage3D
- **Purpose:** Reusable 3D coverflow for projects and certificates.
- **Geometry:** `perspective: 1400px`, `preserve-3d`, active card at `translateZ(40px)`, side cards rotated/translated back.
- **Interaction:** Edge hover roll, drag, wheel, keyboard arrows, touch swipe, prev/next buttons, dot indicators.
- **Rules:** Auto-roll pauses on hover, touch, focus, modal open, and reduced motion.

### WaxSealBadge / WashiTape
- **Purpose:** Craft signatures used on cards, headers, certificates, and postcards.
- **Behavior:** Decorative; hidden from assistive tech with `aria-hidden`.

## Do's and Don'ts

### Do:
- **Do** use Fraunces for display, Plus Jakarta Sans for body, Caveat for notes.
- **Do** keep touch targets at least `44×44px`.
- **Do** pause motion under `prefers-reduced-motion`.
- **Do** validate contact input before opening `mailto:` or `wa.me`.
- **Do** keep factual content sourced from CV/user confirmation.

### Don't:
- **Don't** add command palette, CLI, or hacker-terminal aesthetics.
- **Don't** use neon purple/blue gradients or blurred glassmorphism.
- **Don't** use heavy WebGL/canvas backgrounds; the desk is lightweight `translate3d` parallax.
- **Don't** claim unverified skills, tools, universities, credentials, or project metrics.
- **Don't** allow horizontal page overflow on mobile.
