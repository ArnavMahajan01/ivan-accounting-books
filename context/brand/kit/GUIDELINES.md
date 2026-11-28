# Plumb: Logo Guidelines

Chosen by the author on 2026-11-29. **Still a proposal to the client** (client question 15): the app
is not renamed until he agrees, because the name fixes where his books are kept (see `../README.md`).
Built with the outside `logo-design` skill's process (brief, concepts, tests, kit). Board:
`plumb-board.png` (or open `plumb-board.html`).

## 1. The logo

- **Idea:** your books hang true. A plumb bob on its line, the bob in two equal halves: debits and
  credits, equal, on one straight line.
- **Versions:** horizontal lockup (primary) · stacked lockup · symbol only · wordmark only.
- **Files** (all vector, every shape a filled path; no fonts, strokes, filters or images):

| Use | File |
|---|---|
| Primary, on light backgrounds | `plumb-horizontal-colour.svg` |
| On the teal or the ink colour, or a dark photo | `plumb-horizontal-white.svg` |
| One colour (fax, stamp, engraving) | `plumb-horizontal-black.svg` |
| Square spaces | `plumb-stacked-colour.svg` |
| Symbol, 48 px and up | `plumb-symbol-{colour,black,white}.svg` |
| Symbol, 16 to 32 px | `plumb-symbol-small-{colour,black,white}.svg` (thicker line, wider gap) |
| Wordmark alone | `plumb-wordmark-{colour,black,white}.svg` |
| Mac app icon | `plumb-app-icon.icns` (all sizes 16 to 1024), master `plumb-app-icon.svg` |
| Quick images | `png/` (transparent PNGs) |

## 2. Clear space

Keep a clear zone around the logo, on every side, at least the **width of the bob's line × 3**
(in the horizontal lockup that is 54 units on its 256-unit height, about a fifth of its height). The
zone grows and shrinks with the logo.

## 3. Minimum size

| Version | Screen | Print |
|---|---|---|
| Horizontal lockup | 96 px wide | 25 mm wide |
| Symbol (standard) | 48 px | 12 mm |
| Symbol (small cut) | 16 px | 5 mm |

Below 48 px always use the small cut. At 16 px the standard symbol's line disappears.

## 4. Colour

| Name | HEX | RGB | CMYK (approximate) | Use |
|---|---|---|---|---|
| Plumb teal | `#0F5E6E` | 15 94 110 | 86 15 0 57 | The symbol; the app icon's tile. The app's own brand colour (`--color-brand`) |
| Ink | `#10212B` | 16 33 43 | 63 23 0 83 | The wordmark. The app's text colour |
| White | `#FFFFFF` | 255 255 255 | 0 0 0 0 | Reversed versions |

**Approved pairs:** colour on white or light grey · white on teal · white on ink · black on white.
CMYK values are converted, not proofed; match on press. No Pantone was chosen (not checked).

## 5. Type

The wordmark is drawn, not typed: a monoline geometric sans built from rectangles and circle arcs
(stroke 28, x-height 112, cap height 168 on a 256 grid), so no font licence applies. For text beside
the logo use the Mac's system font (San Francisco), as the app does.

## 6. Don'ts

Don't stretch or squash · **don't use the bob without its line** (without it the split diamond comes
close to Ethereum's logo; the line is what makes it Plumb) · **on dark backgrounds use the white
version** (teal on black is too dark to read) · don't recolour outside the palette · don't rotate it
(upside down it reads as a pin) · don't add shadows, outlines, gradients or effects · don't move or resize the parts of a
lockup · don't type "Plumb" in a font instead of using the wordmark · don't use the standard symbol
below 48 px.

## 7. Tests run (2026-11-29)

**With the logo skill's own tools** (`svg_audit.py`, `search_library.py`, `preview_sheet.py`, from
github.com/kaankiziltug/logo-design-skill `e9eaddc`, run from a scratch copy; each script read first:
standard library only, no network, no other programs, one output file):

- **Audit:** every logo file 99 or 100 out of 100, the app icon 92. No failures, no near-miss angles,
  no tiny details, no text or strokes. The app icon's one warning (white shapes on colour) is
  deliberate: a white mark on a teal tile, which the skill says to ignore.
- **Originality (library of 1,400+ real logos):** no plumb bob, pendulum or plummet in the library.
  The nearest marks are split diamonds: **Ethereum** and Solidity (tall, faceted, chevron gap), F#,
  Hashnode, Tidal. On the skill's shelf test, with those and finance logos, Plumb stands apart in
  colour and in greyscale because of its line. Hence the rule in section 6.
- **Test sheet:** `plumb-test-sheet.html` (open in a browser): sizes 16 to 256, pixel test, eight
  backgrounds, greyscale, one colour, blur, mirror, 180°, browser tab, app icon, circle crop, website
  header, card. Passed, except teal on black (too dark: section 6) and teal on teal (use white).

**Changed because of the tests:**
- The small-size cut was redrawn on a 16-unit grid, so at 16 px its line is exactly 2 px and its gap
  1 px on whole pixels (it had fallen between pixels and blurred). In the skill's own pixel test the
  gap still shows slightly grey at 16 px, because that sheet scales the mark to fit; it stays visible.
- The lockup and wordmark files were cropped tight (the audit noted uneven space above and below).
- Earlier (by eye): the line went from 12 to 18 units beside the wordmark's 28-unit strokes; the
  horizontal lockup's symbol went to full size, centred on the capitals.

**Not done:**
- The skill's `export_variants.py` and `presentation_board.py` were not run (not read in full).
  Exports were made with Electron's Chromium and macOS `sips` and `iconutil` instead.
- **A trademark search.** Search IP Australia (ATMOSS) and the web for "Plumb" in software and
  accounting before the client agrees. Several products use the word.
- A thinned white file (white on dark can look a touch heavier).
