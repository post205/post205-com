# Hero right side: "three streams become one picture"

Approved by Toffer 2026-11-03 ("go"). Goal in his words: show that a working workflow does more
than being efficient. It lets you see things as a whole and gives you a lens to think critically
about the business.

## Placement
- `index.html` hero only. From 900px up the hero inner becomes two columns: copy left as today,
  a canvas (`#wholeCv`, logical 520x400) right, above the fade. Under 900px it sits below the
  Talk to us line, shorter, or is hidden if it crowds the fold.
- Same engine rules as the hidden 205: one canvas, one rAF loop at ~30fps, paused off screen and
  when the tab is hidden, DPR capped, a single static settled frame under reduced motion.

## Loop (about 14 s), then restart with the next owner's thought
1. Scattered (0–4 s): nine small record cards drift in from three sides, tilted, unconnected.
   Three customer cards, three stock cards, three team cards.
2. Settle (4–7 s): cards slide into three labelled columns and square up. Thin lines draw
   between tiles that belong together.
3. One sale rings through (7–10 s): a pulse leaves the customer tile, travels to the stock tile
   (count drops by one), then to the staff tile (records who sold it).
4. The lens (10–13 s): a soft circle of light settles on the connection and one owner's thought
   appears beside it. Then cards loosen back to drifting and the loop restarts.

## Copy rules
Owner's thoughts in Toffer's voice: plain, one fact each, no counting, no triplets, no "runs".

## Out of scope
No video, no library, no change to demo tabs or offer pages.

## Verification
Screenshots at 390 / 1280 / 1920 at each beat (via a `?whole=<ms>` seek hook), inline scripts
syntax-checked, zero page errors, draft deploy before production.
