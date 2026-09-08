# Design Gap Analysis — density & pacing vs mprez.fr

**Method:** Full-page + viewport-frame screenshots of `localhost:3000` and `mprez.fr`
captured at 1440×900 (Playwright, scroll-through to trigger in-view animations).
Compared section by section on five axes: **vertical padding rhythm**, **typographic
scale & hierarchy**, **information density**, **border/divider treatment**, and **accent
color usage**.

**Ground rule:** We match mprez's *structural density and pacing only*. We keep the
charcoal + gold (#D4A853) / sage palette, our own copy, and the honest "Production
Document" content system (no fabricated numbers, real links, placeholders labelled).
We do **not** copy mprez's layout, wording, colors, or assets.

> Note: mprez's tall dark voids were confirmed to be a Framer-Motion `whileInView`
> opacity artifact only on *our* full-page capture — content is real once scrolled in.
> The density gaps below are measured from the scroll-through frames, not the void
> artifact.

---

## Cross-cutting (applies to every section)

- **Vertical rhythm too loose.** `.section-padding` is a flat `6rem` top **and** bottom
  on every band, and each `SectionHeader` adds its own margin below the subtitle before
  content. Stacked, this floats each section in air. mprez runs tighter, asymmetric
  padding and lets large type — not whitespace — create the rhythm.
- **Timid accent.** Gold appears only as thin text, hairline borders, and ~12%-opacity
  dim fills. mprez commits to at least one *saturated filled block* per major section
  (a solid violet CTA panel, a color-blocked headline word). We can do the same in
  **gold** without changing the palette.
- **Display type under-scaled.** Our H2s sit around `clamp(2rem…3rem)`. mprez headlines
  are monumental (roughly 2× ours) with a hard jump from the small tracked label to the
  headline. Our label→headline contrast is soft.
- **Faint dividers.** Borders are `rgba(255,255,255,0.07)` everywhere — barely visible,
  so sections read as one grey wash. mprez uses crisp full-width rules to segment bands
  and rows.

---

## 1. Hero

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | Large empty band between navbar and the badge; content sits centered-low with air above and below | Type starts high and fills the viewport; imagery carries the rest | Pull content up; cut the dead top band; let the headline dominate the fold |
| Type scale | 3-line headline at a modest weight; reads calm, not commanding | Monumental all-caps display filling ~40% of the fold | Increase headline size + weight and tighten line-height so it anchors the fold |
| Info density | Badge + headline + subhead + 2 CTAs + social row — fine content, but spread out | Same element count, packed tight | Reduce inter-element gaps; group CTAs closer to the subhead |
| Dividers | None (fine here) | None | No change |
| Accent | Gold only on the last headline line + badge outline | Bold two-tone headline + solid CTA | Keep gold headline accent; make the primary CTA read as the one saturated block |

## 2. Credibility strip

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | 4-column stat row with vertical dividers — already dense | Logo marquee band | **Closest match already.** Only trim top/bottom padding to match the tighter overall rhythm |
| Type scale | Stat numbers bold, labels muted — good hierarchy | n/a | Minor: nudge label contrast |
| Info density | 4 defensible facts across full width — good | Continuous logo scroll | Keep |
| Dividers | Vertical hairlines between stats — effective | Masked marquee edges | Keep; maybe strengthen hairline slightly |
| Accent | None | None | Optional: tiny gold tick before each stat |

## 3. Credibility / "Let the work speak" + About

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | Huge empty band above the "ABOUT" label; generous gaps throughout | Mission text sits immediately under headline; dense 2-col | Cut the oversized top padding; tighten header→body |
| Type scale | Good headline; label small | Enormous headline, small tracked label | Fine; keep label→headline jump consistent with new scale |
| Info density | About is 2-column but the **right column is an empty portrait placeholder card** — half the row is dead | mprez fills the width with a big colored panel + copy | Give the right column real weight: make the placeholder a designed, on-brand panel (not empty) or move tags/stats into it |
| Dividers | Faint card borders only | Crisp panels | Strengthen the panel edge |
| Accent | Discipline tags are dim grey pills | Solid violet panel | Consider one gold-accented element (active tag / panel corner) |

## 4. Services

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | Big gap between subtitle and the card grid | Tight header→grid | Reduce header bottom margin |
| Type scale | Card titles medium; body light | Card body is dense 5–6 line copy | Keep our copy; tighten card internal padding so cards read fuller |
| Info density | 3-across cards with roomy padding, lots of interior air | 3-across, dense body, **one cell is a solid filled CTA panel** | Add a filled **gold** "start a project" panel as the last grid cell to remove the trailing gap and add density |
| Dividers | Faint card borders | Crisp; filled panel | Strengthen the "Explore service" hairline; add card top-border rhythm |
| Accent | Gold only on icon tile + micro-CTA | Saturated violet panel | Introduce the single filled gold panel described above |

## 5. Process

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | Large void below the last step before the next band | Dense methodology block | Trim bottom padding |
| Type scale | Ghost step numbers + step titles — good idea | n/a | Keep; increase ghost-number presence |
| Info density | **Single column `max-w-2xl`; the entire right half of the viewport is empty** — the worst density offender | Full-width, multi-column dense grid | Move to a 2-column layout (header/intro left, steps right) OR a horizontal step grid so the right half is used |
| Dividers | Thin connector line down the timeline | Ruled rows | Keep timeline; consider a hairline per step row |
| Accent | Gold dot per node, faint ghost number | Bold color | Make node dots + active number more present in gold |

## 6. Portfolio / Selected work

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | Large gap between header and the card grid | Tight | Reduce header bottom margin |
| Type scale | Card titles good; category pill small | Dense | Keep |
| Info density | 3 cards across, generous — acceptable but airy | Denser rows | Tighten card internal padding + grid gap; strengthen the type/role/description stack |
| Dividers | Faint card borders | Crisp | Add a hairline between the media area and the caption block |
| Accent | Category pill gold-tinted, "View project" gold | Bold | Keep; maybe gold hairline on hover only |

## 7. FAQ

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | Roomy rows in a narrow column; big void after the last item | Tight rows | Trim padding; remove trailing void |
| Type scale | Question medium; centered header | Small "FAQ" label-style header, dense grid | Keep our header; the density comes from layout |
| Info density | **Single-column `max-w-2xl`, ~6 items, huge empty sides** — second worst offender | **3-column grid, ~15 items, top-rule per row** | Move FAQ to a **2-column grid** (we have fewer items than mprez; 2-col keeps rows readable while using the full width) |
| Dividers | Very faint per-row hairline | Clear top rule per item | Strengthen the per-row divider so the grid reads as ruled rows |
| Accent | Gold chevron | None | Keep gold chevron; gold rule on the open item |

## 8. Footer

| Axis | Ours | mprez | Gap / fix |
|---|---|---|---|
| Padding rhythm | Preceded by a big CTA card full of interior air; footer itself airy | Dense multi-band footer | Tighten the CTA card padding; reduce footer top padding |
| Type scale | Column headers small-caps; links medium | Same pattern, denser | Keep pattern; tighten line-height between links |
| Info density | 3 columns (brand / services / navigate) with room to spare | **4 columns + a full newsletter band + a bottom legal/social bar**, segmented by rules | Add structure: a clear bottom bar (copyright left, roles/social right) already exists — strengthen it; consider a 4th column or wider link lists to fill width |
| Dividers | One faint rule above the bottom bar | Multiple crisp full-width rules between bands | Strengthen the rule(s); add one above the footer columns |
| Accent | Gold on brand wordmark dot + "Message on Instagram" | Solid violet newsletter button | Keep gold link hovers; the "Message on Instagram" stays the accent element |

---

## Fix order (one section at a time, screenshot-verified)

1. Global spacing tokens (section padding rhythm, header→content gap) — unblocks all.
2. Hero — scale + pull-up.
3. Services — filled gold panel + tighten.
4. Process — kill the empty right half (2-col / grid).
5. Portfolio — tighten cards + divider.
6. FAQ — 2-column grid + ruled rows.
7. Footer — structure + dividers.
8. Credibility strip / About — minor tightening.

Each step: edit → re-capture `localhost` frames → compare against the reference frame →
iterate until density matches before moving on.

---

## Resolution log (screenshot-verified)

Page height fell **10,612px → 9,994px** with the dead space removed (not by cutting
content — by closing voids and using width). Build/lint/types all pass.

- **Global rhythm** — `.section-padding` `6rem` → `4.25rem`/`5.5rem md` (asymmetric,
  responsive); `SectionHeader` bottom gap `mb-16` → `mb-10 md:mb-12`; fixed a bug where
  non-centered section subtitles were still `mx-auto`-centered.
- **Hero** — headline scaled to `clamp(2.75rem … 5.5rem)`, `font-extrabold`, tighter
  tracking/leading so it commands the fold like the reference; top pulled up
  (`pt-32` → `pt-24/28`); inter-element gaps tightened.
- **Process** — the worst offender (single `max-w-2xl`, right half dead) → **2-column**
  layout: sticky header left, timeline right, full width used.
- **FAQ** — narrow single column (~6 items) → **2-column ruled grid**; per-row divider
  strengthened to `border-strong` so it reads as ruled rows.
- **Footer** — closed the empty middle band (brand `col-span-2 max-w-xs` →
  `1.5fr` column, `max-w-sm`); crisper bottom-bar rule; top padding trimmed.
- **Final CTA card** — interior padding `lg:p-20` → `lg:p-16`.
- **Credibility strip / About** — minor top/gap tightening; About header `mb-14` →
  `mb-10 md:mb-12`. Portrait + showreel placeholders intentionally **kept** (real
  assets pending from David — honesty guarantee).

Palette (charcoal + gold #D4A853 / sage), all copy, and the honest Production-Document
content system are unchanged. No mprez layout, text, color, or asset was copied.
