# Anti-slop log

Real copy we shipped, got flagged, and fixed. Concrete beats abstract: when you
catch one of these shapes in your own draft, rewrite it. The general rules live in
[../docs/writing-style.md](../docs/writing-style.md); this is the running tally of
what actually slipped through anyway.

Add an entry every time copy gets flagged. Keep the "shipped" text verbatim so the
shape is recognizable next time.

---

## The shapes that keep slipping through

- **Negative parallelism / cutesy contrast** — "a few clicks, not a spreadsheet night", "isn't just X, it's Y", "forget X, focus on Y". Already banned in the style guide and still the #1 repeat offender. State the positive thing plainly and stop.
- **Folksy aphorism** — "X happens when the calendar lives in one person's head", "when Y lives in someone's head". Generic wisdom-sounding filler. Name the actual situation instead: who does what, by text and chat, and what breaks.
- **Subject pile-up** — three different subjects stacked into one sentence ("hours come from A, leave from B, and C comes off on its own"). Reads confusing. One subject, one clear flow.
- **Vague mechanism** — "comes off on their own", "the math in one place", "a few clicks", "all in one place". Says nothing concrete. Say what actually happens.
- **Fake process / theatrics** — rotating "thinking" words, loading drama before there is anything to load. Match the simplest proven pattern instead.
- **Tone drift** — "improving" copy into something more clever or more American than how Toffer actually talks. The plainer, Filipino-aware line is usually the right one.

---

## Log (newest first)


### 2026-11-02 · offer pages (`crm`, `sufficiency`, `ecommerce`, homepage offers section)

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "Three systems we build most." / "Three versions of what you sell." / "One record, the whole journey." / "One question, asked at the right time." | Toffer: "using numbers as a key thing in the headline. one this, one that, 2 this. not cool." The count is doing the work the headline should do. | "The systems we build most." / "Good, better, best." / "Everything about the customer, on one record." / "Ask how it went at the right moment." | **new rule: no counting in headlines** (one/two/three as the hook) |
| "The sale is made. Then the screenshot arrives." (and the same shape in "Every step went well. The customer still left.") | Toffer: "ai slop like this… i don't like." Two short declaratives staged for drama, the second one a reveal. | "Every GCash payment still gets checked by hand." / "The customer left even though every step went well." | three-short-declaratives ban (applies to two as well); say the problem in one plain sentence |
| "Profit on paper, no cash in the bank." (headline, first draft) | Toffer: "ai slop." Balanced two-beat contrast, X-comma-Y, written for rhythm. | "Profit without cash." (the accountant's own term), then the mechanism in a sentence. | balanced-contrast headline; use the plain term |
| "A business can book ₱75,000 of profit and end the period with ₱19,000 of cash from operations, mostly because ₱60,000 went into new stock and ₱31,000 is still owed…" (paragraph under the cash table) | Toffer: "we already have a chart and people would understand concepts; the numbers repeated again." Prose narrating the figure's numbers. | Cut. The prose carries the concept (profit without cash), the table carries the numbers. | **don't narrate the chart**: numbers live in the figure, concepts in the prose |
| "by FIFO or weighted average, the two methods your accountant will accept" / "Net income" / "Depreciation, added back" / "Cost of goods sold" / "what accountants call a periodic system" | Toffer: "not everyone is into accounting principles… grab the underlying ideas and word it so more people understand, but accountants would appreciate the underlying concepts. If necessary to use jargon, help the reader." | "When the price changes between deliveries, the system knows which cost left the shelf, the way your accountant needs it done." / "Profit for the period" / "Equipment wear, no cash paid out" / "What those cans cost you" / "find out what their goods cost them only when someone counts". Jargon kept once with a gloss: "Accountants call this a perpetual record." | **say the idea, not the term**; if a term must stay, gloss it in the same breath |
| "Once you can see those two numbers, whether to grow, and by how much, becomes a decision you make with the figures in front of you." | Toffer: "ai slop." A simple point inflated with a nested clause and a flourish ("with the figures in front of you"). | "Once you can see those two numbers, you can decide whether to grow and by how much." | say it once, plainly; no closing flourish |
| "Each person who handled her did their job well. Nobody was watching the whole thing." | Toffer: "handled her? sounds bad" and "kinda ai slop." Two staged declaratives, the second a reveal; "handled" reads as rough. | "Everyone she dealt with did their job, and nobody was watching the whole order." | two-beat reveal; say it in one sentence |
| "None of it is in software, and you feel understood every time you walk in." | Toffer: "ai slop." Sentimental closer; "feel understood" is the feeling-word drop. | "She keeps all of it in her head, and that is why her regulars keep coming back." | sentimental closers; say the behaviour, not the feeling |
| "The profit is real. Most of it is sitting in…" / "Written by the sale itself. Nobody encodes a second time, and nothing waits for the count." / "…need no extra work. They fall out of it." | Caught on the full pass after the line above: the same two-beat shape, three more times, in figure notes. | Joined into one plain sentence each. | two-beat reveal; full pass after every flag, the shape repeats |
| Waterfall chart for "where the profit went"; a debit/credit journal for "one sale writes five lines" | Toffer: "this is weird… unnecessary graph" and "why are you listing debit and credit, it's confusing." Turning a table into a chart does not make it clearer, and borrowing the accountant's format brought the accountant's jargon with it. | Two bars, profit on paper against cash that came in, with one sentence on where the rest is. The sale as a plain five-line list. | **graph only when the shape says something the number cannot**; the reader's words, not the profession's format |
| Pages shipped as text columns only | "Missing images and graphics that help understand the thing… readable for people who don't like reading, and scannable." A wall of good sentences is still a wall. | Added a diagram per idea (journey vs steps, the customer record, VAT split, break-even, operating cycle, screenshot bottleneck, GBB ladder) and mono section labels so the page scans. | every explanatory page needs a figure per idea; scannable first |

### 2026-09-02 · 01bigfight raffle pages (`raffle/draw-day`, `for-auditors`)

Toffer caught two in one message. Both were the same move: a closing line that
restates the sentence before it in a tidier shape, standing in for the mechanism.

| Written | Shape | Should have been |
|---|---|---|
| "…because choosing who counts after you have seen the result is choosing the result." | Chiasmus as an ender. Aphorism instead of the mechanism. | "Dropping a key-holder changes the winner, so if we could still do it at 4:05 we would be picking between several possible results." |
| "…and a deadline nobody can meet is not a deadline." | Negative parallelism + quotable drop. | "Mark or Bits still has to open the payment, match it to an order and issue the ticket, so the advertised deadline sits three hours ahead of the cut-off." |
| "Every step either happens at a fixed time or it does not happen at all." | Binary drop in a hero. Caught on the same sweep, not flagged by Toffer. | "Every time below was set before the draw, and none of them moves on the day." |
| "…demonstrates the list did not change in between, rather than asserting it." | Demonstrates-not-asserts flourish. | "So if the value published in the morning still matches the file you download in the afternoon, you have established the list is the same one." |

**Tell:** the paragraph already explained the thing, then a final sentence arrives
to say it again more neatly. If the last sentence could be lifted out and printed
on a poster, it is the tic. Cut it and check nothing was lost — usually nothing was,
because the mechanism was in the sentence above it.

### 2026-08-31 · workshop library, seven-shapes page (`w/lib`, encrypted payload)

Written *after* reading the style guide and this log, and it still shipped nine
slop shapes. Reading the guide first is necessary and not sufficient.

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "Not by industry, and not by what it says on the permit. By the answer to one question." | Textbook negative parallelism, double negation into a reveal. Written the same day the ban was re-read. | "Industry is the wrong axis here, because two businesses in the same trade often get different constraints." | Hard Bans → negative parallelism |
| "The reason is not a failure of intelligence. It is that you cannot see inside anyone else's business." | "Not X. It is Y." | "Owners usually know something is capping them, and naming which thing is the harder part, because you cannot see inside anyone else's business." | Hard Bans → negative parallelism |
| "They are not slumps, and they are not evidence that the owner lost their touch." | Negation stacked twice to make a point that has a positive form. | "They arrive on schedule for the model, whoever happens to be running it." | Hard Bans → negative parallelism |
| "A dead month is a property of the model and not a verdict on the person." | Negative parallelism *and* a quotable drop in one sentence. | "A month with no closings looks identical from the inside whether you worked it hard or not." | negative parallelism; cut quotables |
| "Work on the wrong link and you have spent money and time buying nothing." | Aphorism standing in for the mechanism. The source says something more concrete and more useful. | "Work anywhere else and you add weight to the chain without adding strength." | cut quotables; say the working sentence |
| "The flat opening is the whole risk." / "The only explanation within reach is about you." | One-liner drops closing a paragraph for drama. | "That opening stretch carries most of the risk in the model." / "That leaves your own judgement as the only explanation available." | cut quotables |
| "Hiring takes months, training takes longer, and someone leaving takes capacity with them." | Three-item list, written while re-reading the three-item-list ban. | "Both move slowly, because hiring takes months and the person who leaves takes their capacity with them." | three-item-list tell |
| "a good month can leave you with less cash than a **quiet** one" / "It also settles a **quieter** question" / "What is **actually** missing here" | Banned intensifiers, three of them, in copy written to a brief that named them. | "a slow one" / "a question sitting underneath that one" / "What is missing here" | banned intensifiers: land / kind / actually / quiet(ly) |
| "The difficulty is the price of the model, and it was in the price when you picked it." | Sentimental closer with a neat echo. Ends on the feeling rather than the fact. | "All seven shapes come with a difficulty, and this is the one that came with yours." | sentimental closers; end on the real point |
| "a room full of owners comparing notes supplies one faster than any framework does." | Comparative flourish that is quietly a pitch for the workshop, inside a research page. | "a room of owners comparing notes supplies one." | don't sell inside the argument |

**Two process findings, both worth more than the individual fixes:**

- **The regex scan came back completely clean** after the first pass. Every one of
  the shapes above was caught only by dumping the page to plain prose and reading it
  end to end. Pattern-matching for banned words finds banned words; it does not find
  negative parallelism, drops, or a triplet wearing different punctuation.
- **The first fix pass introduced a new defect** — "strengthening any other link"
  repeated in consecutive sentences — and a duplicated argument about industry being
  the wrong axis appeared in two separate sections. This log already records that
  fixing one slop shape can introduce another; it happened again. Re-read the whole
  thing after fixing, not just the lines you touched.

### 2026-07-30 · internal mapping deck (`in/mapping`, encrypted payload)

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "A diamond is a question, not a stage." (slide headline) | "X, not Y" negative parallelism in a headline. Got a pass because it came from the approved spec; spec copy isn't exempt. | "Every diamond is a question." | Hard Bans → negative parallelism |
| "One head can't be handed over. A wall can." (bold standalone) | Too poetic, one-liner drop. Parallel aphorism standing in for an actual explanation. Toffer wants brevity AND clarity; a quotable that needs decoding is neither. | "The point of mapping is to move the process out of the owner's head and onto a wall, because a wall is something the next person can read." | cut quotables; say the working sentence |
| "Hindi kasama diyan ang Chocolate Kiss: that handover worked…" | Compressed aside that assumes context the reader never got. Summarizing without setup reads as a non sequitur. | Expanded: "Chocolate Kiss is the example everyone reaches for, and it's the wrong one: …" | clarity over compression; give the setup |
| "These aren't rivals. They're all correct. The question is what the client is complaining about." | Staccato triplet again, opened with a negation of a rivalry nobody proposed. | "All five are standard tools, and the client's complaint tells you which one to reach for." | three-short-declaratives ban; state the positive |
| "A hundred years of people worked on this before us. We didn't invent it. We borrowed it, and…" / "…use it well: walk in with a marker and ask what actually happens." | "Didn't invent / borrowed" is negation-then-replacement in short dramatic beats; the marker line is a quotable drop. | (interim fix was itself flagged, next row) | negative parallelism; cut quotables |
| "We took their work and made it simple enough that a small team can use it on a Monday morning." | "Monday morning" is manufactured folksy detail; "made it simple enough" is self-congratulation. Tone drift: the fix for one slop shape introduced another. | "The method is about a hundred years old. It started with the Gilbreths' process charts in the 1920s, and everything in this deck came from the people who kept refining it." | tone drift; state facts, don't perform them |
| "The failures in the study are quieter: …" | "Quiet(ly)" is on the banned-intensifier list (writing-deck rules + batman firewall) and still shipped. Prestige adjective gesturing at meaning instead of stating it. | "The failures in the study are harder to see: …" | banned intensifiers: land / kind / actually / quiet(ly) |
| "That's kapwa: the map has to belong to…" / "Hiya is real: …" / "Wag tao lang. Tao ka — kaya mo 'to." | Naming the value is preaching it. The behavior teaches; the label lectures. (Toffer's call, 2026-07-31: embody values, never name them. Exception: a term whose meaning doesn't exist in English, e.g. "Ang paraan, may daan.") | Kept the behaviors, cut the labels: "a map only works if everyone in the room can read it"; "nobody wants to point out what the mapper missed, so silence isn't agreement." | not preachy; embody, don't name |


| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "Four shapes. One whiteboard. Forty-five minutes." (and the closing echo "Four shapes. One marker. The nerve to ask what actually happens.") | Three varied short declaratives for drama — the staccato-triplet AI cadence. | "It fits on one whiteboard and takes about forty-five minutes." / "walk in with a marker and ask what actually happens." | three-short-declaratives ban; three-item-list tell |
| "Four shapes on one whiteboard, forty-five minutes, and the process is out of their head and on the wall." (the first "fix" of the line above) | Same triad wearing commas. Reformatting a three-item list is not removing it — the enumeration is the slop, not the periods. | Dropped the enumeration and said the thing: "It fits on one whiteboard and takes about forty-five minutes." | three-item-list tell — applies to any punctuation |


### 2026-06-23 · homepage demos (`index.html`)

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "We keep the rates current and the math in one place, so a pay run is a few clicks, not a spreadsheet night." | Negative parallelism + cutesy ("not a spreadsheet night"); "math in one place" / "a few clicks" are vague. | "The SSS, PhilHealth, and Pag-IBIG rates change. We update them when they do, so the deductions stay right. You still see every payslip and approve the run before anyone gets paid." | Hard Bans → negative parallelism |
| "Hours come from the roster, leave from requests, and SSS, PhilHealth, and Pag-IBIG come off on their own. Payslips go out the same run." | Three subjects piled up = confusing; "come off on their own" is vague. | "Nothing to re-enter. The hours and leave are already counted, the SSS, PhilHealth, and Pag-IBIG come out, and each payslip is ready to send." | clarity over cleverness; one flow |
| "Double-bookings happen when the calendar lives in one person's head." | Overused folksy-aphorism mold. | "When bookings come in by text and chat, two people end up in the same slot." | name the real situation, not a maxim |

### 2026-06-21 · FAQ chat (`faq.html`)

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| Rotating "thinking" words (Thinking / Kinikilig / Nagdadasal …) shown on page load before any question was asked | Fake process / overthinking theatrics; pretends to think when nothing is happening. | Simple bouncing typing dots, same as the homepage. | don't fake activity; match the simpler proven pattern |

### Earlier (carried from project memory)

- "Too American" / over-clever chat pill options were replaced with the original simpler, Filipino-aware choices. Don't "improve" the tone away from how Toffer actually talks.
- Three-item lists, cause-effect chains, and solution lists are structural AI tells Toffer flags on sight.

### 2026-11-03 · Team offer page (`/team`, homepage tab + row)

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "Still runs when you are out." (tagline, h1, homepage h3, row) | "runs" is the AI verb for a business; Toffer flagged it on sight. Also "the day runs the same", "run by people", "Tell us who runs what". | "Your staff can decide without you." / "so the customer gets an answer while you are away" / "staffed by people" / "Tell us who decides what." | say the concrete thing the business does |
| "Every decision that only you can make is a reason the business stops when you leave." | Aphorism standing in for the scene. | "Every decision only you can make is a customer waiting while someone finds you." | cut quotables; put the reader in the room |
| "the record that says they are allowed to, and the record that shows you what they decided" | Rhythmic parallel ("the record that… the record that"). | "a written note that they are allowed to, and a way for you to see what they decided" | no rhythmic parallels |
| "The note writes itself at the end of the shift." / "The end of every shift writes a note" | Anthropomorphic cute: shifts and notes do not write. | "Ana writes the note at the end of her shift." / "the person on duty writes a note" | name who does the thing |
| "since a skill only one person holds leaves with that person" | Aphorism drop. | "so the skill stays in the business when they resign" | cut quotables |
| "and the answer is a number you watch" | Quotable closer. | "and keeps the answers month by month" | end on the fact |
| "with you pressing the button" | Cutesy ending. | "You approve each move." | plain |
| "Trusting staff with money is the part owners put off longest." | Sweeping claim nobody measured. | "Most owners keep the money decisions for themselves long after the staff could handle them." | state what is observable |
| "hand over one notch at a time … earn the next notch" | Metaphor used twice for charm. | "hand over one task at a time … until the next stage" | one plain word over a repeated metaphor |
| "gets a teach-back on Friday" | Jargon. | "Pia teaches Ben the order form on Friday" | plain words |
| "stage by stage" (row line) | Rhythmic filler. | cut | no rhythm for its own sake |
| "a referral, one interview, and a feeling" / "what happened, what they did not know, what they need" / "what happened, what we think caused it, what changes" / "hires…, keeps the day on one screen, and hands decisions over" (Team v2 draft) | Four three-item lists in one page, written minutes after re-reading the ban. The triplet is the slop even when every item is real. | "a referral and a feeling" / "what happened, and what they need for tomorrow" / "what happened and what changes" / "hires with both sides choosing, and hands decisions over one stage at a time" | three-item-list tell |
| "and give them room to decide without waiting for you." (flagged by Toffer 2026-11-03; source not found in the repo, the functions, or the session) | "Give them room to…" is the coach-to-owner cliché, and "without waiting for you" is a negative payoff tail bolted on for rhythm. | Say the mechanism: "a stage per task says what each person can decide, and you see what they decided." | no coaching clichés; say the mechanism, not the mood |

### 2026-11-03 · full pass after Toffer flagged the Customers demo line (`index.html`, `/crm`, `/inventory`, `/team`)

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "Small businesses here do this from memory. The trouble starts when the business grows past the people who remember." (homepage Customers demo; same shape on /crm as "…do this without being told. The trouble starts…") | Flagged by Toffer. A sweeping claim about "small businesses here" followed by an aphorism with a quotable tail ("the people who remember"). The sari-sari scene above it already shows the point. | Homepage: "The sari-sari owner keeps all of this in her head, and whoever covers the counter while she is out has none of it. Here each customer is a card the whole team can read." /crm: "Whoever covers the counter while she is out has none of it, and a regular of ten years gets treated like a stranger. We put that memory in a system the whole team can read…" | no maxims; stay inside the example already on the page |
| "She keeps all of it in her head, and that is why her regulars keep coming back." (/crm) | Cause-effect tail ("and that is why") drawing a rule from the scene. | "She keeps all of it in her head, and her regulars keep coming back." | cause-effect chains |
| "Payments land on it the way the bank-deposit demo on the homepage works … When a delivery lands" (/crm) | Banned verb "land", twice. Also pointed at a homepage demo that was retired on 2026-11-02. | "A GCash screenshot comes in, you confirm it from the same screen, and the card moves … Once the delivery is done" | banned verb "land"; copy must match what the site shows |
| "The record that updates itself earns its keep once you carry stock for weeks, sell on terms, or run more than one branch. Then it becomes the thing everything else hangs on." (/inventory) | Idiom ("earns its keep"), a three-item list, and a quotable closer. | "The record that updates itself matters once stock sits on the shelf for weeks or customers pay on terms." | three-item-list tell; cut quotables |
| "Sufficiency is a newer question in sustainability and an old one for anyone who has run a business" (/inventory) | Balanced antithesis (newer / old) built for snap. | "Sufficiency is a word from sustainability for a question every owner already asks" | no constructed antithesis |
| "it never becomes a camera on them" (/team) | Writerly metaphor where a plain action belongs. | "nobody uses it to watch them" | plain words |

Left as is, on purpose: "Most hires here come through a referral and a feeling." (/team and homepage) is the same "here" opener, but it names one observable practice with no maxim after it. Flag it if it reads as the same tell.

### 2026-11-04 · /team v3 "Ask" section

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "…your answer becomes the rule he works by. Then he moves up. When something goes wrong, it asks what changes, with no name in the headline. Google studied its own managers to prove that managers do not matter and found the opposite, and the best ones were coaches first. The questions a coach asks can be learned. The screen asks them, and after a few months you ask them yourself." | Flagged by Toffer. Writerly tails ("the rule he works by", "no name in the headline"), a research drop used as authority, an aphorism ("The questions a coach asks can be learned."), and a quotable promise as the closer. The mechanism was never shown. | "You approve Ben’s third discount in a row. Before the screen moves him up, it asks: what does Ben need to know to decide the next one himself? You type: regulars get up to 10%. Ben sees that line the next time a regular asks. When something goes wrong, the screen asks what happened and what changes. It does not ask who. Those are the questions a good manager asks, and most owners were never shown them." | show the scene, not the lesson; cut quotables; no closer that promises |
| "A board of your people and their tasks, with how far each one has been handed over, and a count of how many things came to you this week." (/team intro) | Toffer: "clear is not complex and not vague." A noun pile with three prepositional phrases. | "One board shows who on your team can do what without you. One number shows how many things still came to you this week." | one idea per sentence, with a verb |

### 2026-11-04 · /team full pass after "numbers as headlines"

| Shipped | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "One board shows who on your team can do what without you. One number shows how many things still came to you this week." (intro) | Toffer: "I really don't like numbers as headlines… this is ai slop." Counting opener, twice, in a rhythmic parallel. | "The board shows how far each task has been handed over, person by person. Whatever still reaches you is counted." | no counting in headlines or openers; no rhythmic parallels |
| "The whole team on one screen." (h2) | Counting again ("one screen"), and generic. | "Where each person is on each task." | same |
| "How many things came to you this week." (h2) | A count as the headline. | "What still reaches you." | same |
| "One question a month." (h2) | Counting headline. | "If they made a mistake, would they say so?" | same |
| "whether it came by Viber, at the counter, or through the screen. It is the number an owner feels, because it is their evenings." | Triplet, then an aphorism. | "on Viber or at the counter. The count goes down as cells on the board move right." | three-item-list tell; cut quotables |
| "reads two things, the stages…" | Counting announcement before a list. | "reads the stages the person reached and their own answer…" | deliver the items |
| "because why starts the defending" / "cut down to what fits at a counter" | Writerly phrasing. | "which only makes people defend themselves" / "cut down to the ones that fit at a counter" | plain words |
| "A cell is how far you have handed that task over." (closer) | Restated the paragraph's first sentence for a landing. | Cut. | stop when the content stops |
| "The number above the board is how many things came to you this week." (homepage) | Leads with "the number". | "Above the board is what still came to you this week." | no counting openers |

### 2026-12-11 · partner price list (`p/`, encrypted payload)

Toffer: "remove ai slop and noise. keep it simpler and clear." First version ran 1,085 words with a calculator, a data diagram and a "moving up" section. Cut to 433 words.

- **Headline that describes instead of naming** — "A landing page that brings in inquiries.", "A full site the client can keep adding to." → "Landing page", "Full website with CMS".
- **Section headline as a sentence about the section** — "What each one is.", "What the 72 hours covers.", "How we bill Organic Intelligence." → no headline, "Changes", "Billing".
- **Cute benefit headline** — "The Page fee counts toward a Site.", "Try a price and see what you keep." → one billing line; calculator removed because the "You keep" row already says it.
- **Restating the card in a diagram section.** The database line on each card was enough. A small graphic on the card replaced the section.
- **Rule for price lists:** label, bullets of five words, one table. A partner reads it to find a number.

### 2026-12-23 · homepage proof captions (draft prompts, not shipped)

| Written | Why it's slop | Fixed to | Rule it broke |
|---|---|---|---|
| "A salon with 17 branches. 2,069 bookings on a busy day." / "A pet grooming shop. 559 pets on record." / "A pottery studio. 510 orders moved off Shopify." | Toffer: "Main issue is it's highlighting numbers like 17 branches, 2,000 bookings. I don't know if that's really the best approach or is it AI slop." The case-study stat line: a count doing the sentence's work, and the count is the client's size, which tells a 15-person owner this is for someone bigger. | "The front desk could not open a client's record. Now any branch opens her name and sees her history." / "Bookings came in through six different forms. Now they go to one board the front desk reads." / "She paid 2% on every sale to use Shopify here. Now the store is hers." | hero-metric template (DESIGN.md); no counting as the hook |

**Rule (wording is Claude's, pending Toffer's own):** a proof caption says what changed for the owner, as a before-and-now pair. A number appears only when it is a cost the reader already pays (2% on every sale, ₱33,000 a year in rented tools, seven seconds to open a page). Numbers that show the client's size stay in `context/proof.md` and off the page.

### 2026-12-23 · preview homepage (`index-c.html`, p205-preview only)

Toffer, on the whole preview: "There's just so much ai slop in the copy." He named no single line. The readings below are Claude's.

| Written | Why it's slop (Claude's reading) | Fixed to |
|---|---|---|
| Hero labels "where we start" / "when you are ready"; "Find the one closest to yours." | A balanced pair written for rhythm, a coaching phrase, and homework for the reader. | Labels "first" / "next". "We've been building websites and business systems for Filipino businesses since 2015." |
| "Find the business closest to yours." (h2) | A headline that gives an instruction where a name belongs. | "Websites we built" |
| "The brand had no website of its own. Now each product line has a page…" and five more captions in the same before/now, two-sentence shape | One template applied six times. "from one screen" and "from one desk" are counting tails. | One plain sentence saying what the site does, e.g. "Each product line has a page, with buy buttons to Lazada and Shopee." |
| "Most clients start with the website, and add the back office when the business needs it." | A sweeping claim nobody measured, telling what the page already shows. | Cut. |
| "Behind the website: the screens we build most, playing on their own." | Replaced an approved line with a colon pivot. | Approved line restored. |
| "The website" label above every screenshot | An eyebrow on every case, naming what the picture shows. | Cut. |

**Rule (Claude's wording, pending Toffer's):** a work caption is one plain sentence about what the site does. Do not run the same sentence shape down a list of cases, and do not add a line that explains the section.

### 2026-12-24 · preview homepage cases

Toffer: "people jsut want visuals. and a lot of what we have now is too muhc words." Each case had a one or two sentence caption explaining what the animation beside it already showed. All five captions were cut; a case is now a label, the client's name, and the moving demo.

**Rule (Claude's wording, pending Toffer's):** where a demo shows the thing, do not also describe it in a sentence.

