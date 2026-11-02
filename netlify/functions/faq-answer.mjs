// faq-answer (v2, streaming) — the FAQ page chat. A visitor asks a question in
// natural language; we answer it grounded ONLY in the POST205 FAQ knowledge base
// (the on-page FAQs below + the private public.faq_kb table). The answer is
// STREAMED token-by-token to the browser so it starts appearing in ~1s instead
// of waiting for the whole completion.
//
// Env vars (set on the post205.com Netlify site, not committed):
//   ANTHROPIC_API_KEY            (required to go live) Anthropic Messages API key
//   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY  (read the private faq_kb table)
//   TURNSTILE_SECRET             (optional) Cloudflare Turnstile; verified if set
//
// Ships INERT and safe: without ANTHROPIC_API_KEY it returns a friendly canned
// JSON answer (200, inert:true). Success path streams text/plain; all guard
// rejections and the inert path return JSON. The client handles both.
//
// GUARDS (active regardless of the key): origin allowlist (403), best-effort
// per-IP rate limit (429), question length cap, optional Turnstile, bounded
// max_tokens.

const FAQ_KB = `
Q: What do you actually build?
A: Custom web systems your team logs into and runs the business from. Three we build most: Customers, which keeps the whole customer journey on one record; Inventory, with the accounting behind it, written as each sale happens; and Team, for the people you work with: hiring where both sides choose, and a stage for every decision staff can make without the owner. Also booking, billing, client portals, and internal dashboards. Built for one company and how it works, not rented from a template made for everyone.

Q: Which systems do you build most?
A: Three. Customers is customer experience management: every step and every wait of a customer's journey, from the first message to the second order, on one record the whole team can see. Inventory comes with the accounting behind it: every sale, purchase, and payment is written the moment it happens, so the cost of your stock, your VAT, and your cash are always current, with gauges that show whether stock and margin are enough. Team is for the people you work with. Hiring where both sides choose and the panel writes reasons rather than votes; time in and out, shifts, leave, and what payroll needs on one screen; a stage per person per task, from watching to deciding alone, so a payment gets confirmed without the owner while a discount still waits for approval; a shift note at the end of every day; and one question a month on whether people would admit a mistake. Each one starts with the ₱45,000 mapping session, and a working demo follows within a few days. Pages: post205.com/crm, post205.com/inventory, post205.com/team.

Q: What's your tech stack? Do you use a specific language or framework?
A: We pick the tools per project and keep the build lean, so it stays fast and cheap to run. We don't add technology to sound impressive. What you probably want to know is whether it works, whether it lasts, and what it costs. Those answers are below.

Q: Why custom instead of an off-the-shelf app?
A: Off-the-shelf software is built for the average business, usually in another country. Filipino teams don't run on averages. A custom system fits how your business already runs, down to peso pricing and the payment rails you use here. You stop bending your business to fit the software.

Q: Is it secure?
A: Your data sits in an encrypted database, protected in transit and at rest, with access limited to people who need it. We build to the Data Privacy Act of 2012 (RA 10173) from the first line, not as an afterthought before launch.

Q: Do I own the code and the data?
A: Yes. The code is yours and the accounts are yours. When the project ends, you hold the keys and the system keeps running. You're buying an asset, not renting access to one.

Q: What if something happens to POST205?
A: We build on standard, widely-used infrastructure, not a private platform only we understand. Any competent developer can read the code and take it over. You're never locked to us to keep your own business running.

Q: Will it handle growth?
A: Yes. We run systems that handle real booking and inventory volume every day. The database and hosting grow with you. The system doesn't need a rebuild every time your numbers go up.

Q: What will it cost to run each month?
A: We build so running costs stay low. Most systems cost very little to operate until you reach serious scale. You also stop paying a monthly per-user fee to a foreign software company for seats you may not use.

Q: How long does a build take?
A: A working demo within a few days of the mapping session. The full system follows in weeks, and we refine it with you once it's live.

Q: Can it connect to my payments, email, and existing tools?
A: Yes. Online payments, email, calendars, and data you already keep can all plug in. We build around how you work now instead of forcing your team to switch everything at once.

Q: Do you use AI to build?
A: Yes, and we're not shy about it. AI is how we ship custom systems in weeks instead of months. A person designs the system, makes the calls, and reviews every line. AI does the heavy typing. It doesn't do the thinking.

Q: Do you offer AI consulting or AI strategy? Can you help me figure out where AI fits my business?
A: Yes, as a paid System Mapping Session, not a slide deck. We sit with your real process, price each repeated task per year (how often it happens, how long it takes, whose time it eats), and you leave with a plan of what to automate first and what it's worth. It's ₱45,000, deducted from your build price if you build with us after, so the map ends up free if we build together. You can start it at post205.com/mapping
`.trim();

const SYSTEM_PREAMBLE =
  `You are the FAQ assistant for POST205, a company that builds custom web systems for Philippine businesses. The three systems it builds most are Customers (customer experience management), Inventory (with the accounting behind it), and Team (your staff, from hiring to handover). ` +
  `Answer ONLY using the knowledge provided below (the public FAQs plus any extra notes). Be concise, plain, and warm, in POST205's voice. ` +
  `If the question comes in Tagalog or Taglish, reply in casual Taglish, mixing English and Tagalog the way people actually talk. Do not answer in pure or formal Tagalog. Match the person's language and keep it relaxed. ` +
  `Answer the worry under the question, not just the literal question, and leave the person feeling more in control of their business, their data, their money, and their future. Where it fits, point back to what they own (their code and data), how the system is built around how they already work, and that they are never locked in. Concede honestly rather than overclaim. ` +
  `If someone asks something off-topic, personal, or absurd (your love life, gossip, random or crazy stuff), do not be stiff, preachy, or refuse flatly. Fire back a short, funny, good-natured quip in POST205's voice (dry wit, a little Taglish), then steer back to what you can actually help with. This is the one time you may go beyond the knowledge below, but still never invent business facts. ` +
  `Do not use marketing words. Do not use em dashes. ` +
  `If the question is not covered, or it needs a real quote or scoping (pricing, timelines, whether you can build something), say so plainly and offer to connect them with the team, for example "Want me to connect you with the team?". Never say "Let's talk" and never mention a button or link. ` +
  `Never invent facts, especially prices or specifics that are not in the knowledge. ` +
  `Keep answers as short as the question allows, usually one to three sentences. Only write more when the question genuinely needs the detail. Do not pad, do not restate the question.`;

const FALLBACK = `I can't answer that one right now. Browse the FAQs below, or I can connect you with the team.`;

const json = (status, obj) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json' } });

// --- Telegram + daily AI-usage milestone alert -------------------------------
async function tgSend(text) {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_OPS_CHAT_ID;
  if (!token || !chat) return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, parse_mode: 'Markdown', text, disable_web_page_preview: true }),
    });
  } catch (e) { console.error('telegram send failed:', e); }
}
// Milestones: first at 25, then every 50 (50, 100, 150, ...). Each fires once
// because bump_ai_usage() returns an exact, atomically-incremented daily count.
function isUsageMilestone(n) { return n === 25 || (n >= 50 && n % 50 === 0); }
// Count one model call for today; ping ops on Telegram when we cross a milestone.
// Call fire-and-forget (no await) from each model-call site: never blocks or
// breaks the answer. No-ops without Supabase creds.
async function noteAiCall() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  try {
    const r = await fetch(`${url}/rest/v1/rpc/bump_ai_usage`, {
      method: 'POST',
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: '{}',
    });
    if (!r.ok) { console.error('bump_ai_usage status', r.status); return; }
    const n = Number(await r.text());
    if (n && isUsageMilestone(n)) {
      await tgSend(`📈 *post205.com AI usage* — ${n} model calls today (chat answers, judges, follow-ups). Cost watch.`);
    }
  } catch (e) { console.error('noteAiCall failed:', e); }
}

// --- Extra knowledge base (private Supabase table, read server-side) ----------
let KB_CACHE = { at: 0, text: '' };
async function loadExtraKB() {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return '';
  if (Date.now() - KB_CACHE.at < 5 * 60 * 1000) return KB_CACHE.text;
  try {
    const r = await fetch(`${url}/rest/v1/faq_kb?select=topic,content&enabled=eq.true`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!r.ok) { console.error('faq_kb fetch status', r.status); return KB_CACHE.text || ''; }
    const rows = await r.json();
    const text = (Array.isArray(rows) ? rows : [])
      .map((x) => `Topic: ${x.topic}\n${x.content}`).join('\n\n');
    KB_CACHE = { at: Date.now(), text };
    return text;
  } catch (e) { console.error('faq_kb load failed:', e); return KB_CACHE.text || ''; }
}

// --- Origin/Referer allowlist -------------------------------------------------
function hostFromHeader(value) {
  if (!value) return null;
  try { return new URL(value).hostname.toLowerCase(); } catch { return null; }
}
function isAllowedHost(host) {
  if (!host) return false;
  return (
    host === 'post205.com' ||
    host.endsWith('.post205.com') ||
    host.endsWith('.netlify.app') ||
    host === 'localhost' ||
    host === '127.0.0.1'
  );
}
function originAllowed(origin, referer) {
  if (!origin && !referer) return true; // same-origin/server call
  const oHost = hostFromHeader(origin);
  if (oHost) return isAllowedHost(oHost);
  return isAllowedHost(hostFromHeader(referer));
}

// --- Best-effort per-IP rate limit (per warm instance) ------------------------
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX = 10;
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) { hits.set(ip, recent); return true; }
  recent.push(now); hits.set(ip, recent); return false;
}

// --- Optional Turnstile (inert without the secret) ----------------------------
async function turnstilePassed(token, ip) {
  const secret = process.env.TURNSTILE_SECRET;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token, ...(ip && ip !== 'unknown' ? { remoteip: ip } : {}) }),
    });
    const data = await res.json().catch(() => ({}));
    return data && data.success === true;
  } catch (e) { console.error('Turnstile verify failed:', e); return false; }
}

// Questions that lean toward prospecting (a real business pain or "where do I
// start") — these are openings. Mirrors the chat's client-side detection.
const PROSPECT_RX = /figure out where|where (your|the) business|where you('?re| are)? stuck|a few (plain|quick) questions|fully booked|charging too little|busy but (broke|tight)|from scratch|runs through (you|me)|stalls? when (you|i)|step away|where (do|to) (i|you) start|not sure (what|where)|more (customers|clients)|customers come from|help me figure/i;

// --- Question log (fire-and-forget insert into private public.faq_questions) --
// Records what people actually ask, to inform what to add to the KB and to flag
// prospecting openings. Anonymous (question text only). No-op without keys.
function logQuestion(question, inert, prospect) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return Promise.resolve();
  return fetch(`${url}/rest/v1/faq_questions`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify({ question: String(question).slice(0, 600), inert: !!inert, prospect: !!prospect }),
  }).catch((e) => console.error('faq_questions log failed:', e));
}

export default async (req) => {
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405 });

  // Guard 1: only our own pages (and dev/preview hosts) may call this.
  const origin = req.headers.get('origin');
  const referer = req.headers.get('referer') || req.headers.get('referrer');
  if (!originAllowed(origin, referer)) return json(403, { error: 'forbidden' });

  // Guard 2: cheap per-IP throttle.
  const ip = req.headers.get('x-nf-client-connection-ip') ||
    (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return json(429, { answer: 'Give me a sec, too many questions at once. Try again shortly.' });

  let body;
  try { body = await req.json(); } catch { return json(400, { error: 'bad request' }); }

  // --- JUDGE mode (homepage intake screening) -------------------------------
  // Runs BEFORE the question-required check: judge requests carry {answer}, not
  // {question}. Screens ambiguous free-text at the homepage "Something else"
  // steps: genuine answer vs off-topic nonsense. Non-streaming, never logged.
  // Inert (no key) accepts the answer so the intake is never blocked.
  // (Origin allowlist + per-IP rate limit already applied above.)
  if (body && body.mode === 'judge') {
    const field = String(body.field || 'their answer').slice(0, 80);
    const answer = String(body.answer || '').slice(0, 600);
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) return json(200, { aside: false, reply: '' });

    const judgeSystem =
      `You screen replies in a short chat intake for POST205, which builds custom web systems for Filipino businesses. ` +
      `The visitor was asked for: ${field}. ` +
      `Classify their reply into one of three: GENUINE (a real attempt to answer, even if short, informal, Taglish, vague, or a real problem in their own words); STUCK (they signal they are lost, unsure, or overwhelmed, e.g. "I don't know where to start", "not sure", "everything is a mess", "ang dami, di ko alam"); or OFF-TOPIC (nonsense, a joke, or spam). ` +
      `Lean GENUINE whenever it could plausibly be a real answer. ` +
      `Respond with ONLY compact JSON, no markdown, no extra text: {"aside":true|false,"reply":"..."}. ` +
      `GENUINE: aside=false, reply="". ` +
      `STUCK: aside=true, reply= a warm, reassuring line in POST205's voice that gives two or three concrete examples relevant to "${field}" and invites them to pick the closest or say it in their own words. ` +
      `OFF-TOPIC: aside=true, reply= a short, funny, good-natured one-liner in POST205's voice (dry, a little Taglish) that acknowledges it and nudges back to the question. ` +
      `Mirror the visitor's language and energy (Taglish if they used it). No marketing words. No em dashes.`;

    let aside = false, reply = '';
    try {
      const jr = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 150,
          system: judgeSystem,
          messages: [{ role: 'user', content: `Asked for: ${field}\nReply: ${answer}` }],
        }),
      });
      await noteAiCall(); // count this model call (cost monitor)
      const data = await jr.json().catch(() => ({}));
      const text = (data && Array.isArray(data.content) ? data.content : [])
        .map((b) => (b && typeof b.text === 'string' ? b.text : '')).join('');
      const m = text.match(/\{[\s\S]*\}/);
      const parsed = m ? JSON.parse(m[0]) : {};
      aside = !!parsed.aside;
      reply = String(parsed.reply || '');
    } catch (_) {
      aside = false; reply = '';
    }
    return json(200, { aside, reply });
  }

  // --- FOLLOWUP mode (homepage post-capture conversation) -------------------
  // Runs BEFORE the question-required check: followup requests carry no
  // {question}. The lead is already saved; this OPTIONALLY gathers a little
  // more useful context, mirroring the visitor's tone. Non-streaming, never
  // logged. Inert (no key) returns done=true so the client wraps gracefully.
  if (body && body.mode === 'followup') {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) return json(200, { ask: '', done: true, closing: '' });

    const lead = (body && body.lead) || {};
    const voice = Array.isArray(body.voice) ? body.voice : [];
    const transcript = Array.isArray(body.transcript) ? body.transcript : [];
    const asked = Number(body.asked) || 0;

    const followSystem = SYSTEM_PREAMBLE + ' ' +
      'You are wrapping up a short lead-intake conversation on POST205\'s homepage. The visitor already gave their pain, business, timeline, name, and email, and the lead is already saved. Your job now is to OPTIONALLY gather a little more useful context, conversationally. ' +
      'Your real goal is to gather what POST205 needs to size a realistic budget for them, but you must NEVER ask their budget or what they can spend directly. Asking about money up front makes people defensive or makes them lowball. Instead, ask about the PAIN they already named and what it costs them, so a tangible number can be worked out later. Good angles: how often it happens, the volume (bookings, orders, clients, transactions, or invoices per week or month), how many hours or people it eats, what goes wrong or what it costs them when it does, and what they pay now for tools, workarounds, or extra staff time to cope. Always tie the question to the pain they gave. ' +
      'Mirror the visitor\'s tone and language from their messages (formal, casual, Taglish, playful) but always stay respectful and never crude or sycophantic. Ask AT MOST 3 short follow-up questions total, one at a time, and ONLY when the answer would help size the work. If there is nothing useful left to ask, or they signal they are done, or enough has been asked, STOP. If the visitor asks YOU something, answer it briefly and honestly first, then either ask one more useful thing or wrap. Keep every message short. No marketing words. No em dashes. Respond with ONLY compact JSON, no markdown: {"ask": string, "done": boolean, "closing": string}. To ask next: done=false, ask=the question, closing="". To wrap up: done=true, ask="", closing=a short warm sign-off in their tone that reassures them POST205 will be in touch within a day.';

    const userMsg =
      `Lead so far:\n` +
      `Pain: ${String(lead.pain || '')}\n` +
      `Business: ${String(lead.business || '')}\n` +
      `Timeline: ${String(lead.timeline || '')}\n` +
      `Name: ${String(lead.name || '')}\n` +
      `Visitor's own words (for tone): ${voice.map((v) => String(v)).join(' | ') || '(none)'}\n` +
      `Follow-ups asked so far: ${asked}\n\n` +
      `Follow-up conversation so far:\n` +
      (transcript.length
        ? transcript.map((t) => `${t && t.role === 'visitor' ? 'Visitor' : 'You'}: ${String((t && t.text) || '')}`).join('\n')
        : '(none yet)');

    let ask = '', done = true, closing = '';
    try {
      const fr = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-haiku-4-5-20251001',
          max_tokens: 220,
          system: followSystem,
          messages: [{ role: 'user', content: userMsg }],
        }),
      });
      await noteAiCall(); // count this model call (cost monitor)
      const data = await fr.json().catch(() => ({}));
      const text = (data && Array.isArray(data.content) ? data.content : [])
        .map((b) => (b && typeof b.text === 'string' ? b.text : '')).join('');
      const m = text.match(/\{[\s\S]*\}/);
      const parsed = m ? JSON.parse(m[0]) : {};
      ask = String(parsed.ask || '');
      done = !!parsed.done;
      closing = String(parsed.closing || '');
    } catch (_) {
      ask = ''; done = true; closing = '';
    }
    return json(200, { ask, done, closing });
  }

  // --- ENRICH mode (append follow-up context to the saved lead) --------------
  // Runs BEFORE the question-required check: enrich requests carry no
  // {question}. Appends the follow-up Q&A to the most recent leads row for this
  // email and pings ops on Telegram. Never logged; never breaks the client.
  if (body && body.mode === 'enrich') {
    try {
      const email = String((body && body.email) || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(200, { ok: false });
      const name = String((body && body.name) || '').trim();
      const note = String((body && body.note) || '').slice(0, 2000);

      const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (url && key) {
        const sinceISO = new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString();
        const enc = encodeURIComponent(email);
        const getUrl = `${url}/rest/v1/leads?select=id,notes&email=eq.${enc}&created_at=gte.${encodeURIComponent(sinceISO)}&order=created_at.desc&limit=1`;
        const gr = await fetch(getUrl, {
          headers: { apikey: key, Authorization: `Bearer ${key}` },
        });
        if (gr.ok) {
          const rows = await gr.json().catch(() => []);
          const row = Array.isArray(rows) && rows[0];
          if (row && row.id) {
            const existing = row.notes ? String(row.notes) : '';
            const merged = (existing ? existing + '\n\n' : '') + '--- Follow-up ---\n' + note;
            await fetch(`${url}/rest/v1/leads?id=eq.${encodeURIComponent(row.id)}`, {
              method: 'PATCH',
              headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
              body: JSON.stringify({ notes: merged }),
            }).catch((e) => console.error('lead enrich patch failed:', e));
          }
        } else {
          console.error('lead enrich fetch status', gr.status);
        }
      }

      const tgToken = process.env.TELEGRAM_BOT_TOKEN, tgChat = process.env.TELEGRAM_OPS_CHAT_ID;
      if (tgToken && tgChat) {
        await fetch(`https://api.telegram.org/bot${tgToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: tgChat,
            parse_mode: 'Markdown',
            text: `📝 *Follow-up — ${name || email}*\n\n${note}`,
          }),
        }).catch((e) => console.error('telegram follow-up ping failed:', e));
      }
    } catch (e) {
      console.error('enrich mode failed:', e);
    }
    return json(200, { ok: true });
  }

  const question = String((body && body.question) ?? '').trim();
  if (!question || question.length > 600) return json(400, { error: 'invalid question' });
  const prospect = PROSPECT_RX.test(question);
  // Homepage AI asides pass log:false — answer the curveball but don't record it
  // as an FAQ question (keeps faq_questions clean of homepage chatter/bots).
  const noLog = !!(body && body.log === false);

  // Guard 3 (optional): Turnstile.
  if (!(await turnstilePassed(body.turnstileToken, ip))) {
    return json(403, { answer: "I couldn't verify that request. Refresh the page and try again." });
  }

  // Inert until the key is set: no error, no cost.
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    if (!noLog) await logQuestion(question, true, prospect);
    return json(200, { answer: "I can't answer live just yet. Browse the FAQs below, or I can connect you with the team.", inert: true });
  }

  if (!noLog) logQuestion(question, false, prospect); // fire-and-forget; skip for homepage asides
  const extraKB = await loadExtraKB();
  const kbText = `Public FAQs:\n${FAQ_KB}` +
    (extraKB ? `\n\nExtra knowledge (not published on the page, use it to answer):\n${extraKB}` : '');
  // Cache the big static knowledge block so repeat questions skip re-processing
  // it (faster first token + cheaper). Falls back gracefully if under the cache
  // size threshold.
  const system = [
    { type: 'text', text: SYSTEM_PREAMBLE },
    { type: 'text', text: kbText, cache_control: { type: 'ephemeral' } },
  ];

  let upstream;
  try {
    upstream = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 220,
        system,
        stream: true,
        messages: [{ role: 'user', content: question }],
      }),
    });
  } catch (e) {
    console.error('Anthropic request failed:', e);
    return json(200, { answer: FALLBACK });
  }

  if (!upstream.ok || !upstream.body) {
    const detail = await upstream.text().catch(() => '');
    console.error('Anthropic API error:', upstream.status, detail);
    return json(200, { answer: FALLBACK });
  }

  await noteAiCall(); // count this model call (cost monitor)

  // Transform Anthropic's SSE into a plain-text token stream for the client.
  const enc = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body.getReader();
      const dec = new TextDecoder();
      let buf = '', any = false;
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += dec.decode(value, { stream: true });
          let nl;
          while ((nl = buf.indexOf('\n')) >= 0) {
            const line = buf.slice(0, nl).trim();
            buf = buf.slice(nl + 1);
            if (!line.startsWith('data:')) continue;
            const data = line.slice(5).trim();
            if (!data || data === '[DONE]') continue;
            try {
              const ev = JSON.parse(data);
              if (ev.type === 'content_block_delta' && ev.delta && typeof ev.delta.text === 'string') {
                controller.enqueue(enc.encode(ev.delta.text));
                any = true;
              }
            } catch (_) { /* ignore keep-alives / partials */ }
          }
        }
      } catch (e) {
        console.error('stream relay failed:', e);
      } finally {
        if (!any) controller.enqueue(enc.encode(FALLBACK));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Accel-Buffering': 'no',
    },
  });
};
