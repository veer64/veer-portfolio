# Veer Sanghavi · Portfolio · Design Reference

## About this site

A 15-frame editorial portfolio styled like a vintage sports magazine crossed with Distill.pub and The Players' Tribune. Title: **Vol. 01 · The Comeback Kid**. Built for both desktop (1024px+) and mobile (380-768px).

5 chapters:
- **00 · Cover** — masthead intro
- **01 · Roots & Origins** — 4 frames (brother, VIT friends, VIT education, closing)
- **02 · Hustle & Receipts** — 7 frames (scoreboard, NY Life ×2, Tech Mahindra ×2, Tredence, Research Shelf)
- **03 · The Move** — 1 frame (Tempe / ASU)
- **04 · What's Next** — 1 frame (NYC / AAA / May 2026)
- **Closing** — 1 frame (LeBron + Liverpool + YNWA + contact)

## Color palette

| Name      | Hex       | Used for                                          |
|-----------|-----------|---------------------------------------------------|
| beige     | `#EDE2CC` | Page background                                   |
| ink       | `#1A1410` | Primary text, dark panels                         |
| soft-ink  | `#3A2F26` | Secondary text, muted captions                    |
| red       | `#C8102E` | Accent — kickers, drop shadows, italic emphasis   |
| cream     | `#FAF6ED` | Light fills, text on dark panels                  |

## Fonts

- **Fraunces** — display font. Used italic black 900 for headlines and pull quotes. Used italic 400 for body emphasis.
- **JetBrains Mono** — mono font. Used uppercase for kickers, labels, metadata, navigation.
- **Inter** — body font. Used sparingly for small UI text.

Load all three via `next/font/google` in `app/layout.tsx`.

## Signature visual moves (used across many frames)

1. **Red drop shadows on hero panels** — offset 10–14px on x AND y, blur 0, solid red. Gives panels physical depth without softness.

2. **Red horizontal line prefix** — 30px wide, 1.5px thick, sits before uppercase mono kickers like a magazine section marker. Example: `— WHERE IT ALL BEGAN`.

3. **Big red italic Fraunces numbers** — chapter markers. "01", "02", "03", "04". Sized 8rem on desktop, scaled down on mobile.

4. **Grain texture overlay** — fixed-position SVG noise pattern, 18% opacity, mix-blend-multiply. Gives the page a slight printed-magazine texture.

5. **Radial vignette** — subtle dark gradient from transparent at center to ~15% dark at edges. Adds depth without being heavy.

6. **Dashed dividers** — 1px dashed lines at ~30% opacity for separating content cells inside panels. Never use solid lines for this — always dashed.

7. **Pulsing red dot in masthead** — small red circle, 7px diameter, in the top-left of the sticky header. Pulses gently with a 2-second loop.

8. **Photo treatment** — every photo gets a 1.5px dark border + the red drop shadow. Optional small red label tab inside the top-left corner of the photo (e.g., "CHAPTER 03").

## Frame-by-frame index

| #  | Filename                          | Description                                                          |
|----|-----------------------------------|----------------------------------------------------------------------|
| 00 | `00-cover.png`                    | Cover. Masthead title and intro.                                     |
| 01 | `01-roots-brother.png`            | Chapter 01 opener. Photo with brother in Kashmir + "Roots & Origins" |
| 02 | `02-roots-vit-friends.png`        | VIT friend group photo + diptych                                     |
| 03 | `03-roots-vit-education.png`      | "Two educations at VIT" + V. Sanghavi stat card                      |
| 04 | `04-roots-closing.png`            | Four-year timeline + closing photo                                   |
| 05 | `05-hustle-scoreboard.png`        | Chapter 02 opener. Three-card scoreboard intro to the internships    |
| 06 | `06-nyl-part-1.png`               | NY Life Part I. Retrieval engine diagram                             |
| 07 | `07-nyl-part-2.png`               | NY Life Part II. Ground Truth + Complementarity Venn + Final Line    |
| 08 | `08-tm-part-1.png`                | Tech Mahindra Part I. "Which one is real?" + invert/regenerate grid  |
| 09 | `09-tm-part-2.png`                | Tech Mahindra Part II. Pipeline + Insight Band + Final Line          |
| 10 | `10-tredence.png`                 | Tredence single frame. NLP pipeline + 99/75 finding                  |
| 11 | `11-research-shelf.png`           | 5 papers catalog + chapter bridge                                    |
| 12 | `12-the-move.png`                 | Chapter 03. Tempe / ASU friend group                                 |
| 13 | `13-whats-next.png`               | Chapter 04. NYC / AAA / May 2026                                     |
| 14 | `14-closing.png`                  | Closing match programme. LeBron + Liverpool + YNWA + contact         |

## Voice and tone

The portfolio's editorial voice is calibrated, honest, and avoids over-claiming. We say "what we measured" and "what we didn't" instead of "we crushed it." Code should match — clean, simple, no over-engineering. If something can be done with plain Tailwind, don't reach for a heavier solution.