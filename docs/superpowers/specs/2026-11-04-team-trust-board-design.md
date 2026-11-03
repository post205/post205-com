# Team offer v3: the trust board

Date: 2026-11-04. Replaces the v2 page (Hire / The day / Decide / Stay, shipped 2026-11-03).

## Why

Customers has one idea (the whole journey) and the fiber chart shows it. Inventory has one
idea (the perpetual record) and the ledger demo shows it. Team v2 had four sections and only
one of them, the handover stages, was about the idea. Toffer, 2026-11-04: Team should be about
leading a team that thinks on its own; then "too small"; then "less fancy, more of measure
trust or something that they would really use and want."

## The idea

An owner of fifteen people trusts the way the sari-sari owner trusts: by seeing. Past the
point where they can see everything, trust becomes all or nothing. The system gives the seeing
back, so trust is handed over one task at a time, and the owner can read what was decided.

## The thing they would use

**The board.** Every person down the side, every task across the top, and in each cell the
stage that person is at on that task: watches / recommends, you decide / does it, you check
the same day / does it, you check weekly / does it alone. A cell moves up after a run of good
calls and down after a bad one. Nobody is scored; a cell is how far that task has been handed
over.

**The number.** How many things came to you this week, against last month. It goes down as
cells move right. That is the figure an owner watches, because it is their evenings.

**The question.** Toffer, 2026-11-04: "one thing we do is ask the right questions. it's slowly
teaching the leader how to ask (coaching leadership)." At the moments that matter the screen
asks the owner the question a good manager would ask (Project Oxygen behaviour 1: is a good
coach; Delizonna: replace blame with curiosity): third approval in a row, "what would Ben need
to know to decide the next one himself?", and the answer becomes the rule he works by; when
something goes wrong, "what changes?", with no name in the headline; end of week, "which of
these could someone else have decided?", and the picks become the next handovers. Source Toffer sent 2026-11-04: Ibarra & Scoular, "The Leader as Coach", HBR Nov–Dec 2019
(ask and listen, not tell and sell; GROW: goal, reality, options, will; reality questions in what,
when, where, who, never why; "how likely, 1 to 10"; brief-exchange questions "What have you already
thought of?" and "What really matters here?"). Mechanism on the page: a request reaches the owner
with the staff member's answers to "what else have you thought of" and "how sure, 1 to 10", and
the owner can send one question back instead of the answer.

Under those two sit the screens they already need (time record, leave, cutoff, payslips,
hiring). Hiring feeds the board: a new hire starts every cell at "watches". The monthly safety
question stays as one line, because a cell only moves when people say so when they slip.

## Copy

- Spelled-out line: **Who can do what without you.**
- Headline: **Know who to trust with what.** (same shape as Inventory's "Know what enough looks like.")
- "May kasama ka, and you like who you are with." moves to the hiring section, where both
  sides choosing earns it.
- Sections: The board / The number / Ask / Hand over / Hire / Say so / The rest / How we start.
- Guardrail unchanged: the record hands over and never scores or ranks a person.
- No triplets, no maxims, no "runs", no "land". Insight on screen before it is said.

**The question bank** lives in `context/coaching-questions.md` (moment, who is asked, the question, the
source). The Ask section shows it as a table; the demo asks the questions at the matching actions.

## Demo (same on /team and the homepage Team tab)

Tabs: Board (default), Time, Leave, Payroll, Hiring. Top strip: Came to you this week ·
Decided without you · Waiting on you · Would say so. Board pane: a table, people × tasks,
each cell a 5-segment stage bar with the stage word; a note line under it.

Actions, in autoplay order: GCash payment comes in (Ana confirms alone) · Customer asks Ben
for a discount (waits on you) · Approve (third in a row, Ben moves up a stage) · Pia closes
the store (you check the same day, cash matched) · Mara is hired (new row, every cell at
watches) · The monthly question (4 of 5) · End of the week (count 14 against 31, Ben's
discounts no longer come to you). Reset.

Homepage: tab copy and offers row follow the same lines; SEQ captions rewritten; the Remotion
loop (`tools/offer-loops/src/Team.tsx`) already shows this story and stays.

## Verification

Regenerate from `build_offers.py`; copy demo markup and script into `index.html` so both are
byte-identical. Syntax-check inline scripts. Playwright on both pages, desktop and 390px:
press every action, no page errors, no horizontal overflow, screenshots viewed. Draft deploy,
screenshot the draft. Production only on Toffer's word.
