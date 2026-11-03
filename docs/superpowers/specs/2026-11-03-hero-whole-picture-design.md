# Hero right side: one week, three layers, one cursor

Approved by Toffer 2026-11-03. Goal in his words: show that a working workflow does more than
being efficient. It lets you see things as a whole and gives you a lens to think critically
about the business.

Version 1 ("three streams become one picture": record cards settling into three columns, one
sale travelling across, then an owner's thought) was built, reviewed and rejected the same day:
"it doesn't make sense". The columns were a list, not a whole, and the closing thought was not
something the picture had shown. Rule: the insight must be visible on screen before it is said.

## Placement
- `index.html` hero only. From 900px up the hero inner is two columns: copy left, a canvas
  (`#wholeCv`, logical 520x400) right. Hidden under 900px (labels do not survive phone scale).
- Same engine rules as the hidden 205: one canvas, one rAF loop at ~30fps, paused off screen and
  when the tab is hidden, DPR capped, a single still frame under reduced motion.

## Cases (one per loop, rotating)
1. Thursday: Milo out, two suki left with nothing, Ben alone. Ask: does Ben get to reorder?
2. Saturday: the most visits, Pia alone. Ask: does Pia pick who joins her?
3. Monday: Aling Nena did not come, the rice untouched, Ana off. Ask: rice, or Ana?
4. Friday: the delivery came, nine still there on Sunday. Ask: ordered for which week's crowd?

## Loop (20 s)
1. 0–3.3 s: three layers draw one at a time, each on its own slightly shifted axis: customer
   visits as dots per day (two on Thursday afternoon are hollow), the Milo stock level as a step
   line (10 on Monday, 0 by Thursday, delivery Friday), who was on shift as bars (Ben alone on
   Thursday).
2. 3.6–4.8 s: the layers snap onto one week axis; day labels and gridlines appear.
3. 5–8.8 s: a cursor with a soft lens of light sweeps Monday to Sunday, comes back and stops on
   Thursday. Hovering the canvas moves the cursor yourself.
4. On Thursday: the three facts light ("left with nothing", "out of stock", "alone"), then
   WHAT YOU SEE: "Thursday: the Milo was out, and two suki left with nothing." and WHAT YOU
   ASK. The answer holds until 19 s, fades by 19.8 s, restart. Hovering pauses the loop's clock. The last answer stays on screen, dimmer, until the next one lands.

## Copy rules
Plain, one fact per line, no counting, no triplets, no "runs". The SEE line names only what the
picture shows.

## Verification
Screenshots at 1280 and 1920 at each beat (via `/?whole=<ms>`), the real loop screenshotted
running, 390 confirms the canvas is hidden with no overflow, inline scripts syntax-checked,
zero page errors, draft deploy before production.
