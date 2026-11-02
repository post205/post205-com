> **Retired on the homepage, 2026-11-02.** The hero intake chat was replaced by the same lead form the offer pages use (see `context/decisions.md` → Offers). This document is kept for the FAQ chat's engine history and in case a conversational intake is wanted again.

# POST205 chat — the conversation script (first draft)

A tailored `STEPS` flow for the conversational intake on **post205.com**, to be built with
the pattern in `docs/CHAT-FEATURE-HANDOFF.md`. It maps **1:1 to the Netlify contact form
already in `index.html`** (`name="contact"`, fields `business`, `pain_point`, `timeline`,
`name`, `email`, honeypot `bot-field`) — so the chat submits to the *same* place as the
existing form. No new backend, no Supabase needed.

Voice: post205's own — direct, plain, no agency fluff. "Custom software for Filipino
business owners, built around how you actually work."

---

## The flow (5 questions → submit)

| # | key | field it fills | UI | Bot says |
|---|---|---|---|---|
| 1 | `business` | `business` | free text | "Let's talk software. First — what kind of business do you run?" |
| 2 | `pain_point` | `pain_point` | free text | "Got it. What's the biggest headache you'd want software to fix?" |
| 3 | `timeline` | `timeline` | chips | "Makes sense. When are you hoping to start?" → *Right away · In a few months · Just exploring* |
| 4 | `name` | `name` | text | "We can help with that. What's your name?" |
| 5 | `email` | `email` | email (validated) | "Thanks, {first}. Best email to reach you?" |
| → | submit | — | — | "Got it — we'll read this ourselves (not a bot) and reply within a day. Talk soon." |

Keep it to **5 questions.** Resist adding budget/company unless post205 actually wants
them — the existing form doesn't, and shorter converts better.

---

## `STEPS` (drop-in, matches the engine in the handoff §3)

```js
const state = { business:'', pain_point:'', timeline:'', name:'', email:'' };

const STEPS = [
  { key:'business', ask: askBusiness },
  { key:'pain',     ask: askPain },
  { key:'timeline', ask: askTimeline },
  { key:'name',     ask: askName },
  { key:'email',    ask: askEmail },
];

async function askBusiness(){
  await botSay("Let's talk software. First — what kind of business do you run?", 480);
  askInput('text', 'e.g. a retail shop, a clinic, a restaurant', (v)=>{ state.business = v; next(); });
}
async function askPain(){
  await botSay("Got it. What's the biggest headache you'd want software to fix?", 520);
  askInput('text', 'e.g. inventory, bookings, reports by hand…', (v)=>{ state.pain_point = v; next(); });
}
async function askTimeline(){
  await botSay("Makes sense. When are you hoping to start?", 460);
  askChips([
    { val:'Right away',     label:'Right away' },
    { val:'In a few months',label:'In a few months' },
    { val:'Just exploring', label:'Just exploring' },
  ], (v)=>{ state.timeline = v; next(); });
}
async function askName(){
  await botSay("We can help with that. What's your name?", 440);
  askInput('text', 'Your name', (v)=>{ state.name = v; next(); }, { autocomplete:'name' });
}
async function askEmail(){
  const first = (state.name||'').split(' ')[0];
  await botSay(`Thanks, ${first}. Best email to reach you?`, 480);
  askInput('email', 'you@email.com', async function handle(email){
    if (!isEmail(email)){ await botSay("Hmm, that doesn't look like an email — mind checking it?", 440); askInput('email','you@email.com',handle,{autocomplete:'email'}); return; }
    state.email = email; next();   // next() past the end → submit()
  }, { autocomplete:'email' });
}
```

---

## Submit → the existing Netlify form (replaces the Supabase insert)

```js
async function submit(){
  flowActive = false; clearUndo();
  await botSay("Sending…", 360);

  // Anti-abuse (handoff §9): honeypot + min-fill-time + dedupe — keep these.
  const hp = (document.getElementById('hp-chat')?.value || '').trim();
  const fp = JSON.stringify([state.email, state.business, state.pain_point]);
  let dupe = false; try { dupe = sessionStorage.getItem('p205_last') === fp; } catch(_){}
  if (hp || performance.now() < 4000 || dupe){ await finishOk(); return; }
  try { sessionStorage.setItem('p205_last', fp); } catch(_){}

  // Netlify Forms: POST url-encoded to the page, with form-name=contact.
  // The static <form name="contact" data-netlify="true"> must stay in index.html.
  try {
    const body = new URLSearchParams({
      'form-name': 'contact',
      'bot-field': hp,                 // honeypot field Netlify expects
      name: state.name,
      email: state.email,
      business: state.business,
      pain_point: state.pain_point,
      timeline: state.timeline,
    });
    const res = await fetch('/', { method:'POST', headers:{ 'Content-Type':'application/x-www-form-urlencoded' }, body: body.toString() });
    if (!res.ok) throw new Error('netlify ' + res.status);
    await finishOk();
  } catch(_){
    await botSay("Something went wrong on our end — email us directly at hello@post205.com.", 480);
  }
}

async function finishOk(){
  const first = (state.name||'').split(' ')[0];
  await botSay(`Got it, ${first}. We'll read this ourselves — not a bot — and reply within a day.`, 600);
  // retire the persistent CTA (handoff §4)
  try { window.P205Chat && window.P205Chat.complete && window.P205Chat.complete(); } catch(_){}
}
```

Notes:
- **Keep the static `<form name="contact" data-netlify="true" hidden>`** in `index.html` —
  Netlify needs it at build time to register the form. The chat just POSTs the same fields.
- The existing visible form can stay as the "prefer a plain form?" fallback (link under the chat).
- If post205 later moves submissions to Supabase/an edge function, only `submit()` changes —
  the rest of the engine is untouched (that's the point of the split in handoff §2).

---

## What to confirm with the human before building

1. Is **5 questions / these fields** the intake you want, or add/remove any?
2. The three **timeline** chips — keep these labels?
3. Submit to **Netlify Forms** (matches today) — or are you about to switch backends?
4. Brand tokens to theme `chat.css` (accent color, fonts) and where the chat lives (hero?).

Then follow the handoff's port steps (§11) and **verify on WebKit by tapping, submit stubbed.**
