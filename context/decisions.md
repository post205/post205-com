# Decisions

Settled calls across the POST205 ecosystem. Check here before re-deciding. Each line
is the rule; the link is the full reasoning. If a call is genuinely wrong, change it
here and in its source doc, don't just work around it.

Canonical sources (read in full when the work touches them):
- **[../docs/build-rules.md](../docs/build-rules.md)** — architecture, stack, DNS, secrets, design rules.
- **[../DESIGN.md](../DESIGN.md)** — the visual system (theme, color, type, elevation, bans).
- **[../docs/writing-style.md](../docs/writing-style.md)** — voice + hard bans (see also [anti-slop-log.md](anti-slop-log.md)).
- **piandre-www/docs/SECURE-SUBMISSION.md** — the public-form security pattern. Copy into every new public-form project.

---

## Stack & build
- Vanilla HTML/CSS/JS. No frameworks, no build step unless the app genuinely needs one. The output is what you write. (`build-rules.md`)
- Hosting: Netlify, deploy via CLI with the token in `.env` (not GitHub auto-deploy for the static sites). (`build-rules.md`)
- Database: Supabase. Each client entity gets its own project (never mix client data). POST205's own tools share one project. (`build-rules.md`)
- Fonts: system fonts only. `system-ui` body, `ui-monospace` labels. No Google Fonts, no web fonts.
- Secrets: `.env` (local, never committed) and Netlify dashboard (production, server-side). Service role + API keys **never** in frontend. Commit a blank `.env.example`.
- Private subdomains: `robots.txt` Disallow all, no sitemap/schema. Public sites: full SEO (sitemap, JSON-LD, canonicals).

## Design
- One theme: light teal field (`#e7efee`) under a dark masthead (`#141416`). No theme toggle (deprecated 2026-06-17).
- Accent `#0e9a9d` on light, `#3BD1D3` only on dark. The Economy Rule: accent on at most ~10% of a screen. Three teal elements is too many.
- Every neutral derives from the accent hue (~181°). No pure grays, warm creams, or slates.
- Type: weights 800 (headers) and 400 (body) only. No 500/600 — the gap is the hierarchy. Text columns max ~680px.
- Flat surfaces, tonal layering for depth. No decorative box-shadow. Hover/focus shifts opacity, not elevation.
- Banned permanently: Syne, Lora, DM Sans, Inter; gradient text; thick `border-left/right` accent stripes; glassmorphism-by-default; identical card grids; the hero-metric template.
- Line breaks: headings and short lead lines get `text-wrap: balance`, body paragraphs and list items get `text-wrap: pretty`, so no heading ends on a lone word ("looks / like.") and paragraphs wrap evenly. Toffer flagged the orphaned last word on 2026-11-02. Check on a 390px viewport before calling a page done.
- Section boundaries: nothing touches a divider. Every section, grid, and sticky rail ends with at least 44px of padding before the next section's border. Toffer flagged a card sitting on the divider twice on 2026-11-02; check the bottom edge of every section in the screenshot, not just the top.
- Explanatory charts: build to the journey-map checklist (actor and scenario in the caption, phases on one time axis, the feeling line aligned under them, one customer verbatim, the opportunity marked). Where the desktop chart cannot shrink to a phone, ship a phone-sized variant of the same chart; never a swipe-to-see-the-ending chart. Logged 2026-11-02 after the CRM journey chart went through three rounds.
- Mobile: 16px inputs (iOS zoom), `overflow-x: clip`, dvh, 44px touch targets, `env(safe-area-inset-bottom)`.

## Security & compliance
- Public forms: cheap guards (honeypot + min-fill + dedupe) now → Turnstile-verified edge-function write + revoke anon INSERT before a domain goes live. (`SECURE-SUBMISSION.md`; also the go-live block in [CLAUDE.md](../CLAUDE.md).)
- RLS on every table. Toffer-only tools gate on `auth.uid()`; client teams use a `profiles` role column (only admins publish).
- RA 8792 (E-Commerce Act): an email/electronic acceptance is a binding signature. Used on the sign.* pages. Don't silently edit a signed acceptance record; log a dated correction or have them re-sign.
- RA 10173 (Data Privacy Act): clients own their data. POST205 is a collaborator, not a custodian.

## Naming & brand
- Spelling: **POST205** / post205 (no space). "POST 205" only in formal proper-name prose.
- Email privacy: `toffer@post205.com` is **never** on a public page (source, mailto, JSON-LD). Public contact = forms. `dpo@post205.com` for legal/privacy. `office@post205.com` is OK to expose (the FAQ KB uses it).
- Admin/ops always on its own subdomain (`desk.`, `ops.`), never an `/admin/` path. A path can be guessed; a subdomain is a separate surface.
- Never name infrastructure vendors (Supabase, Netlify, Resend) in client-facing copy. Use generic terms ("cloud database", "email delivery service").
- Client owns their domain, DNS, database, email, and social accounts. Give them a CNAME; never touch their registrar credentials.

## Offers (settled 2026-11-01)

- **The homepage chat is retired; the hero carries the same lead form as the offer pages** (Toffer, 2026-11-02: "the chat is more of a friction than something cool"). The conversational intake asked five answers one at a time before the visitor knew what we build, took over the phone screen on first tap, and was the most clicks of anything on the site. Now: name, mobile, email, preferred channel, book the map or get a quote, then the optional step-two questions that size the job (what it should do, how they run it today, team size, timing) instead of the bot's budget-probing follow-up. Same Netlify form (`offer-lead`, page `home`) and the same `submit-lead` Telegram ping. The FAQ chat stays, because it answers real questions. Rule going forward: a chat earns its place only when the visitor has a question; a form in a chat costume is friction.

- **The three offers are called by the plainest nouns: Customers, Inventory, Online store** (Toffer, 2026-11-02, reversing the same-day SukiOS / SapatOS / TindahanOS idea: "naming them is a bad idea, let's just call them as they are"). Spelled-out lines: "Customer experience management", "With the accounting behind it", "Your own e-commerce". Path to get here (all 2026-11-02): CEM/Sufficiency/E-commerce → SukiOS/SapatOS/TindahanOS → CEM/Inventory/E-commerce → IMS → Toffer: "or even clearer, like marketing, inventory and ecommerce" → these. "Marketing" was turned down for the first because that page is about keeping customers after the inquiry, not getting them. The category terms (CEM, IMS, e-commerce) stay in the spelled-out lines, page copy, and FAQ for search and for people who know the terms. URLs `/crm`, `/inventory` (moved from `/sufficiency` with a 301; was never live), `/ecommerce`. "Sufficiency" survives only as the idea inside the Inventory page (the enough gauges, "Why the gauges say enough"), not as a name. Each name keeps a rounded-square icon (ChatGPT-made, in `images/os/`) as a badge beside it: tabs, demo copy, homepage rows, page heroes. The homepage demo tabs are the same three screens as the pages, self-playing with captions, no action buttons.
- Three offer pages at `/crm`, `/sufficiency`, `/ecommerce`, each opening with the problem in pesos (pitch order: these people have this problem that costs this much → what we build → what you get). The homepage keeps its four working demos and adds a short section pointing to the three. Replacing the demos with a category list was rejected: the demos are proof.
- **Offer 1 is named CEM, spelled out as customer experience management** (Toffer, 2026-11-02, reversing the earlier "door word CRM" call). The page never assumes the reader knows what a CRM is: it says what the system does in plain words. Tagline is "The whole journey counts" (from the HBR subtitle, "Touchpoints matter, but it's the full journey that really counts"), because the idea is the whole experience, not tracking where a customer sits. The URL stays `/crm` because that is what people type into search. Still no "not a CRM" framing.
- **Offer 2 is named "Sufficiency"** (inventory + basic accounting), always with a plain subtitle because the word is unfamiliar to a buyer. Rejected: "IMS" (reads as ISO Integrated Management System), "efficiency" (wrong idea, and the S&E course lists it as a different approach), "good enough" (= satisficing in the same course). Register: *lasting*, never *not growing* or *degrowth*.
- **Offer 2's core idea is perpetual recording** (Toffer, 2026-11-02): every sale, purchase, and payment written the moment it happens, the way the accounting course's perpetual system works, because that is what automation needs most. Cost of goods, VAT, break-even, days, and shrinkage are derived from that ledger, never encoded twice. The page leads with it; "sufficiency" is the goal it serves.
- **Close on the same page.** Offer pages carry their own lead form (name, mobile, email, preferred channel Viber/WhatsApp/Telegram/text, and a choice: book the ₱45,000 mapping session or get a quote). The lead is captured on step one; step two asks what the system should do, how they run it today, team size, and timing (quote) or one line about the business (map), with a skip link. Step two posts a details ping only, no second lead. On wide screens it is a sticky right rail; on phones it sits at the end with a sticky bottom bar that scrolls to it. No redirect to the homepage chat, no extra click (Toffer, 2026-11-02: "always close the deal on the same page if possible. less clicks better"). Submits to Netlify Forms (`offer-lead`) and `/api/submit-lead` for the Telegram ping, with honeypot + 4s min-fill + session dedupe.
- "What we build" on every offer page is a working screen, not a feature list (Toffer, 2026-11-02: "there is a better way to present what we build"). Press an action, watch the record write itself and the numbers move. Sufficiency: sell, customer pays, receive delivery. CEM: inquiry, quote, deposit, deliver, with the wait turning teal and the "how did it go?" going out on delivery. E-commerce: order, report payment, confirm from one screen, parcel arrives. Bullets shrink to one paragraph under the screen. Graph only when the shape says something the number cannot.
- Grounding for all three: AIM MIB coursework briefs in [mib-briefs/](mib-briefs/) and the three HBR pieces (Rawson/Duncan/Jones 2013; Teixeira/Mendes 2019; Mohammed 2018). Public copy quotes numbers from them without naming the professors or the school.

### 2026-11-03 · Team replaces Online store as the third offer
- Toffer audited the three offers against the MIB courses: Customers = marketing (journey), Inventory = Language of Business + Sustainability (sufficiency). Online store was marketing again (BMC revenue streams, Good-Better-Best). The third offer is now **Team**, grounded in Leading Teams (HRL 604): Frei & Morriss "impact continues into your absence" as the thread; Sims et al. five-stage empowerment as the mechanism (a stage per person per task); Porter's end-of-day reflection as the shift note; Delizonna's one psychological-safety question monthly; Toffer's own "teaching debt" rule.
- Name: **Team**, line "Who can do what without you", URL `/team`, tagline "Your staff can decide without you." ("Still runs when you are out" was flagged as slop the same morning: "runs" is an AI word here.) `/ecommerce` 301s to `/crm` (the store sits inside Customers now). The store copy and demo stay in the generator as `RETIRED_ecommerce_page()` and in `tools/offer-loops/src/Ecommerce.tsx`.
- Guardrail from the course material (LuzLab case, Dima et al.): Team records and hands over; it never scores or ranks people.
- Hero descriptor changed with it: "Keeps track of your customers, your stock, and your team."
- Same day: the homepage hero form became a button that opens the form as a fixed panel (desktop lower right, phone bottom sheet; form-chat dock pattern), with a "Talk to us" pill once the hero scrolls off. Cookie note made quiet: bottom-left, small, no emoji, fades in after 2.5s and out by itself.
- Later the same morning Toffer gave the point of Team in his words: "may kasama ka, and you like who you are with": software that gives staff autonomy and lets the owner choose who they work with. Page rebuilt (v2) as four sections, Hire (both sides choose; panel writes reasons not votes; never scores a person), The day (time in/out, shifts swapped within rules, leave, shift note, payroll inputs), Decide (the five stages), Stay (Google "people quit managers"; one monthly question; mistake log with no name in the headline; 3-month review reads stage reached + "would you stay"). Tagline is his line verbatim; sub-line "Your staff, from hiring to handover". Skeleton came from the eight HR activities in Dima et al. (Sessions 9-10). Bartlett is not in the course folder; nothing of his is quoted.

### 2026-11-03 · Hero right side: one week, three layers, one cursor
- Toffer's goal in his words: show that a working workflow does more than being efficient. It lets you see things as a whole and gives you a lens to think critically about the business. The empty right half of the desktop hero now carries this as a live canvas (same engine rules as the hidden 205: one rAF loop, paused off screen, DPR capped, one still frame under reduced motion; hidden under 900px because the labels do not survive phone scale).
- First attempt (record cards drifting into three columns, one sale travelling across, then an owner's thought) was rejected: "it doesn't make sense". The columns were a tidy list, not a whole, and the thought at the end was not something the picture had shown. Rule learned: **the insight has to be on screen before it is said.**
- Shipped story, loop of 14 s: three layers draw one at a time on their own axes (customer visits as dots, the Milo stock level as a step line, who was on shift as bars), then snap onto one week axis. A cursor sweeps the week like a lens, comes back and stops on Thursday, where the layers line up: two hollow dots ("left with nothing"), the zero stretch of the stock line ("out of stock"), Ben's bar ("alone"). Then two lines under it: WHAT YOU SEE ("Thursday: the Milo was out, and two suki left with nothing.") and WHAT YOU ASK (three questions rotate, e.g. "Does Ben get to reorder, or do we order on Wednesday?"). Hovering the canvas moves the cursor yourself; the facts light only when it is on Thursday.
- Then "nice but can we have different cases so it's not boring": four weeks now rotate, one per loop. Thursday (Milo out, two suki left with nothing, Ben alone → does Ben get to reorder); Saturday (busiest day, Pia alone → does Pia pick who joins her); Monday (Aling Nena did not come, the rice untouched, Ana off → does she come for the rice or for Ana); Friday (delivery came, nine still there on Sunday → did we order for last week's crowd). Test hook `&case=<n>`.
- Pacing for slow readers (Toffer: "what if people are slow to reading"): loop is 20 s, the text types in about half the time and the finished answer holds about ten seconds; hovering the picture stops the clock (the loop's own clock `vt` only advances while the pointer is away); the last SEE/ASK lines stay on screen, a little dimmer, while the next week draws, replaced only when the next answer lands. Declined for now: clickable dots per case.
- Chosen over "the business as one loop" (wholeness without a concrete insight) and "fragments become one screen" (closest to the rejected version).
- Spec: `docs/superpowers/specs/2026-11-03-hero-whole-picture-design.md`. Test hook: `/?whole=<ms>` freezes the loop at a time for screenshots.
- Same day, earlier: the hidden hero 205 now snaps each logo pixel to an exact k×k block of grid cells with the real mark's gaps; free-floating math had made uneven, squashed pixels.

## Settled — don't revisit (recurring mistakes)
- **Revoke anon INSERT last**, only after every writer has moved to the edge function. Revoking early broke a still-direct `.insert()` on piandre-booking.
- **Service role key never ships to the browser** — it bypasses RLS entirely.
- **No `/admin/` on a public site** — separate subdomain, separate security model.
- **Don't name vendors in client copy** — it confuses ownership and makes clients feel locked in.
- **No build step by reflex** — a Duda site moved to vanilla and maintenance dropped.
- **No self-signup on private tools** — admins add team members.
- **BIR 10-year retention**: official invoices/proposals can't be deleted inside the window; show a lock notice, not a delete button. (accountinus)
- **Don't "improve" Toffer's voice** into something more clever or more American than how he actually talks. The plainer line wins. (see [anti-slop-log.md](anti-slop-log.md))

### 2026-11-04 · Team v3: the trust board
- Toffer: Customers is clearly about the journey and Inventory about the perpetual record, but Team's idea was scattered across four HR sections. First try, "a team that thinks on its own", he called too small; "trust, with a record behind it" he called too fancy. What stuck: "measure trust, something they would really use and want."
- Shipped idea: **the board**. Every person down the side, every task across the top, each cell the stage that task has been handed over to (watches / asks you / you check same day / you check weekly / alone). Next to it, **the number**: how many things came to you this week, against last month. Spelled-out line "Who can do what without you", headline "Know who to trust with what." (same shape as Inventory's "Know what enough looks like."). "May kasama ka…" moved into the hiring section.
- Toffer's addition mid-build: the system asks the owner the question a good manager would ask (coaching leadership), e.g. on the third approval in a row, "what would Ben need to know to decide the next one himself?", and at week's end, "which of these could someone else have decided?". Section "Ask" on /team; in the demo as the note text. Source Toffer named: Ibarra & Scoular, "The Leader as Coach" (HBR 2019): GROW, ask-and-listen, what/when/where/who not why, "how sure, 1 to 10". Shipped as: Ben's ask reaches the owner with his answers to "what else have you thought of" and "how sure, 1 to 10", and the owner can send "what really matters here" back instead of the answer.
- Toffer, later 2026-11-04: the coaching is the idea, not a section ("we ask the right questions… it's not just managing people, it's leading by coaching"). Question bank by moment, with sources, in `context/coaching-questions.md`; the /team Ask section now carries a table of the moments and the questions, and the demo asks them (Ben before the owner; Pia at end of shift; the team monthly, then the owner back).
- Guardrail unchanged: a cell is how far a task has been handed over, never a score. The Remotion loop (Team.tsx) was rebuilt the same day as the board itself (tiles as tall as the stage; short tiles bounce decisions to the dark "you" tile; one grows and its decisions stay). Spec: docs/superpowers/specs/2026-11-04-team-trust-board-design.md.

## 2026-12-11 · Partner (agency) website packages

- **Three packages by plain noun: Page, Site, Store.** Page = one landing page with an inquiry form, on a database shared per agency. Site = multi-page with editor and articles, own database. Store = Site plus catalogue, checkout and back office, own database.
- **Two prices on the partner page:** what POST205 bills the agency, and a suggested client price. The agency sets its own client price. A calculator on the page shows what they keep.
- **Proposed figures, before VAT, awaiting Toffer's confirmation:** Page 25,000 build + 24,000 a year (suggested 40,000 + 36,000). Site 85,000 + 90,000 (suggested 130,000 + 120,000). Store 150,000 + 120,000 (suggested 220,000 + 180,000). Site and Store yearly care sit at or above the 7,500 a month floor because each carries its own database. Page is the exception because it shares one.
- **Change requests:** support group, 72 hours, two a month on Page. New sections, pages, redesigns and features are quoted. Written in because an earlier landing-page deal grew past its scope.
- **Where it lives:** `p/rtd2vv4viz2j/`, password gate over an AES-encrypted payload (`packages.enc.json`), same method as `/in/` and `/w/`. The shell holds no figures. Source and password are in `tools/partner-packages/`, which is gitignored. Rebuild: edit `oi.html`, then `node tools/encrypt-deck.mjs "<password>" tools/partner-packages/oi.html > p/rtd2vv4viz2j/packages.enc.json`.
- **Next partner:** copy the folder to a new slug, write that partner's source file, encrypt with a new password.
