# tools.ly — growth & revenue plan

A practical 90-day plan for turning the rebuilt tools.ly into a site that earns. It starts with
the **Invoice Generator** (`/invoice-generator/`) because it is the first page with real commercial
intent: people searching for it are trying to bill a client, not to pass five minutes.

Everything here is written to be executed by one person with a screen recorder and a free
Buffer/Metricool-style scheduler. No growth hacks that would put the domain at risk.

---

## 1. Positioning in one sentence

**Free browser tools that never upload your files — fast enough to use at work, private enough to
use with client data.**

That sentence is the filter for every video, post and tool idea. If a promotion does not make that
promise concrete, it is not on-brand.

### Who the first 1,000 visitors are

| Audience | What they search | Which tool to lead with |
| --- | --- | --- |
| Freelancers and solo consultants | “free invoice generator”, “invoice template pdf” | Invoice Generator |
| Small agencies and studios | “compress image without uploading”, “resize image” | Image Compressor / Resizer |
| Students and office workers | “word counter”, “percentage calculator”, “date difference” | Word Counter / Percentage |
| Privacy-conscious professionals | “password generator”, “QR code generator offline” | Password / QR |
| Arabic-speaking users | local-language tools | Arabic edition (`/ar/`) |

Pick **one audience per week**. A channel that tries to talk to everyone gets watched by no one.

---

## 2. Ship before you promote

- [ ] Deploy the current build to Cloudflare Pages (`npm run build`, output `dist/`).
- [ ] Verify the deployment: `node tools/check-live.mjs https://tools-ly.pages.dev`.
- [ ] Add the domain to Google Search Console and Bing Webmaster Tools; submit `sitemap.xml`.
- [ ] Enable Cloudflare Web Analytics (cookieless, no consent banner needed) or another
      privacy-first counter. Do not add a heavy third-party tag.
- [ ] Claim the handles: `@toolsly` on YouTube, TikTok, Instagram, Pinterest and LinkedIn
      (or the closest available variant — keep the same name everywhere).
- [ ] Put the same profile photo, banner and one-line bio on every account.
- [ ] Add a UTM convention: `?utm_source=youtube&utm_medium=video&utm_campaign=invoice-launch`.
- [ ] Create a simple press kit page or shared folder with logo, screenshots and the one-liner.

**Do not wait for perfection.** A working tool with three videos beats a perfect tool nobody sees.

---

## 3. Revenue ladder

### Stage 0 — what exists now
The site is static, ad-free, analytics-free and works offline. That is a genuine differentiator and
the reason people trust it with client data. Protect it.

### Stage 1 — affiliate links on buying-intent pages (start here)
Add 1–2 plainly disclosed affiliate links where the visitor is already trying to complete a task:

| Page | Natural recommendation | Why it converts |
| --- | --- | --- |
| Invoice Generator | accounting/invoicing SaaS for recurring billing, or an e-signature tool | the visitor is already billing someone |
| Image Compressor / Resizer | stock photos, a design tool, Cloudflare Images | they are preparing assets for publishing |
| Password Generator / Checker | a password manager | the next logical step after generating one password |
| QR Code Generator | printed QR stands, sticker printing, a dynamic-QR service | physical use is the obvious follow-up |
| Unit Converter | none — leave it alone | forcing a link here destroys trust |

Rules:
- One affiliate block below the tool, never inside the tool controls.
- Add a visible “How this site makes money” line and link it from the footer and the privacy page.
- `rel="sponsored nofollow"` on every affiliate link.
- Never recommend a product you have not actually used. If you have not used it, use a
  non-affiliate link or no link.

### Stage 2 — sponsorship / house ads
Once a page has steady search traffic, a relevant newsletter or SaaS can sponsor it for a flat
monthly fee. This keeps the no-tracking promise: one static image, one link, no script.
Price by page, not by impression, until you have reliable numbers.

### Stage 3 — display ads (only with eyes open)
AdSense is the obvious next step, but it conflicts with two things this repo currently enforces:

1. `tests/url-integrity.mjs` fails the build if any page loads a third-party script.
2. The site promises that tools work offline and never hand a visit to an ad network.

If you decide to run ads, do it deliberately:
- Put ads on **informational pages only** (articles, tool explanations), never inside the tool
  workspace, and never on the Arabic tool pages until they have their own review.
- Add a consent banner for EEA/UK traffic and update `/privacy/`.
- Add `ads.txt`, a `google-adsense-account` meta tag and a single loader component.
- Relax the external-asset guard for that one allow-listed script, or the build will correctly
  refuse to ship.
- Expect low RPM on utility traffic. Ads are a supplement, not the plan.

### Stage 4 — a paid template pack
The invoice tool creates a natural product: **“Freelance paperwork pack”** — invoice, quote,
receipt and late-payment reminder templates in HTML/PDF/DOCX, with a short guide to numbering and
payment terms. Sell it for $9–$19 on Gumroad or Lemon Squeezy. The free tool stays free; the pack
saves setup time and is easy to fulfil automatically.

Do not paywall the generator, watermark the PDF, or sell “remove the credit line”. Those tactics
convert once and cost the brand.

---

## 4. YouTube: the main engine

### Channel concept
**Tools.ly** — “one useful tool, one real problem, under two minutes.”
Screen recordings, no face required. Calm voiceover, large cursor, captions.

Two formats:

| Format | Length | Purpose | Cadence |
| --- | --- | --- | --- |
| Short / vertical | 30–60 s | discovery, one tip | 2 per week |
| Tutorial / horizontal | 4–8 min | search traffic, trust | 1 per week |

### First 12 videos

1. How to make a professional invoice for free (no Word, no signup) — **lead video**
2. Invoice mistakes that delay payment (and the 7 fields that fix them)
3. How to save an invoice as a PDF on phone and desktop
4. Compress an image without uploading it (privacy test)
5. Resize a photo to an exact pixel size for a job application
6. Generate a QR code for a Wi-Fi network (no app)
7. QR code for a restaurant menu — print-ready in 60 seconds
8. Create a strong password you can actually remember
9. Check whether a password has already leaked — without sending it anywhere
10. Count words and reading time before you send a draft
11. Calculate a discount and VAT in your head (percentage tool)
12. Work out how many days until a deadline (date difference)

### Lead video script — “Free invoice in 90 seconds” (60–75 s)

> **[0:00–0:03] Hook, on screen: a blank invoice and a stack of tabs closing.**
> “You don’t need Word, Excel or a $29-a-month subscription to send a professional invoice.”
>
> **[0:03–0:15] Show the page.**
> “Open tools.ly/invoice-generator. It runs in the browser. No account, no upload — your client’s
> details never leave this tab.”
>
> **[0:15–0:35] Type the business name, client, one line item.**
> “Add your business details, who you’re billing, and what for. Quantity, rate, tax if you charge
> it. The total updates as you type.”
>
> **[0:35–0:50] Point at the number and dates.**
> “Give it a number you can find again, an issue date and a due date. ‘Net 14’ is fourteen days.
> Put the payment details in the terms box — that one line prevents most late payments.”
>
> **[0:50–1:05] Click Print / Save PDF, show the dialog.**
> “Print, or choose Save as PDF. It’s sized for A4, no watermark. You can also download the HTML
> or save the JSON to reuse next month.”
>
> **[1:05–1:15] End card.**
> “Free, private, no signup. tools.ly — link in the description.”

### Title and description template

**Title pattern:** `[Outcome] without [common annoyance]`
Examples: “Make a PDF invoice without Word or signup”, “Compress photos without uploading them”.

**Description:**
```
[One sentence restating the outcome.]

→ Tool: https://tools.ly/invoice-generator/?utm_source=youtube&utm_medium=video&utm_campaign=invoice
→ All tools: https://tools.ly/all-tools/

Everything runs in your browser. No account, no upload, no install.
Some links may be affiliate links; they never change the price you pay.

Chapters:
00:00 The problem
00:15 Build the invoice
00:50 Save as PDF
01:05 Reuse it next month
```

**Tags:** free invoice generator, invoice template, how to make an invoice, invoice pdf,
freelance invoice, small business tools.

### Production checklist
- Record at 1080p or higher; zoom the browser to 125–150 % so text is readable on a phone.
- Use a large cursor and a click highlight.
- Cut every pause. Aim for one idea per 10 seconds.
- Burn captions into Shorts; upload a subtitle file for long videos.
- Pin a comment with the direct tool link.
- Reply to every comment for the first 60 days.

---

## 5. Short-form: TikTok, Instagram Reels, YouTube Shorts

Post the same vertical clip to all three, with the platform-native caption. Do not cross-post a
watermarked file.

### Six hooks that work for utility tools
1. “Stop paying for a PDF invoice tool.”
2. “This is what your browser can do with client files — without uploading them.”
3. “POV: your client asks for the invoice as a PDF.”
4. “Three fields that make clients pay on time.”
5. “Your QR code is boring. Make it print-ready in one minute.”
6. “I checked whether my password leaked. It never left my laptop.”

### Format
- 0–2 s: the problem, on screen, no logo intro.
- 2–8 s: the tool appears; one action per second.
- 8–25 s: the payoff (finished invoice / smaller file / working QR).
- Last 3 s: “Free at tools.ly. No signup.” — text on screen, not a long spoken CTA.

### Cadence and repurposing
- 2 Shorts per week, cut from the long tutorial.
- 1 native TikTok per week with a different hook.
- Reels get the same clip with a slightly longer caption.
- Reuse the best-performing short as a YouTube ad only after it earns 10k organic views.

---

## 6. LinkedIn: credibility and B2B traffic

LinkedIn is not for memes. It is where freelancers, agency owners and operations people see a tool
and forward it to a colleague.

### Setup
- Personal profile headline: “I build free, private browser tools at tools.ly.”
- Create a Tools.ly company page; add the logo, a one-line description and the domain.
- Post from the personal profile, reshare from the company page. People follow people.

### Four-week posting plan (2 posts per week)

**Week 1 — the problem**
> Most invoices are late because of ambiguity, not cash flow.
> The client can’t tell what the charge is for, or when it’s due, or where to pay.
> I rebuilt our invoice generator around those three failures. It runs in the browser, needs no
> account, and prints to A4 without a watermark.
> Free: tools.ly/invoice-generator

**Week 2 — the privacy angle**
> I won’t ask you to upload a client’s passport, contract or invoice to a tool I built.
> Every tool on tools.ly runs in the tab. There is no upload endpoint, no database, no account.
> That is a harder engineering constraint than adding a server — and the reason agencies can use it.

**Week 3 — the practical checklist (carousel)**
> 7 things every invoice needs before it leaves your desk:
> 1. A number you can find again
> 2. Both legal names
> 3. A description a non-specialist understands
> 4. Quantity and unit price
> 5. Tax, only if you actually charge it
> 6. A due date
> 7. Payment details in the document, not in a separate email
> [Carousel: one item per slide, last slide links to the tool.]

**Week 4 — the build-in-public lesson**
> I removed the signup from our invoice tool. Completion went up because there was nothing to
> complete. Sometimes the growth feature is the feature you delete.

### LinkedIn routine
- 15 minutes a day: comment meaningfully on 5 posts by freelancers, accountants and agency owners.
- Never drop a link in someone else’s thread unless they asked for a tool.
- Reply to every comment with a follow-up question, not a pitch.

---

## 7. Telegram, Pinterest and communities

### Telegram (`https://t.me/toolsly`)
- Weekly “tool drop”: one screenshot, one use case, one link.
- Monthly poll: “Which tool should I build next?” — the answer is free product research.
- Pin the invoice generator for the launch month.
- Keep it useful; a channel that only broadcasts links dies.

### Pinterest
Pinterest is a search engine with a long memory. Create 3–5 vertical pins per tool:

| Pin text | Destination |
| --- | --- |
| “Free invoice template that saves as PDF” | invoice generator |
| “7 things every invoice needs” | invoice generator |
| “Compress a photo without uploading it” | image compressor |
| “QR code for your Wi-Fi — no app” | QR generator |
| “How many days until your deadline?” | date difference |

Use a 1000×1500 canvas, large text, the tool screenshot, and the domain at the bottom.

### Reddit and Facebook groups
Rules first, link second. In r/freelance, r/smallbusiness, r/Entrepreneur and local freelancer
groups: answer the question in the thread, mention the tool only if it directly solves the problem,
and disclose that you built it. One useful comment beats ten link drops.

---

## 8. 30-day launch calendar

| Day | Action |
| --- | --- |
| 1 | Deploy, verify live URLs, submit sitemap to Search Console and Bing. |
| 2 | Record the invoice lead video; publish the long version. |
| 3 | Cut two Shorts from it; post to YouTube Shorts, TikTok, Reels. |
| 4 | LinkedIn post #1 (the problem). Share in 2 relevant groups. |
| 5 | Pinterest: 3 invoice pins + 2 image-compressor pins. |
| 6 | Telegram tool drop. Email 5 freelancer friends asking for blunt feedback. |
| 7 | Review Search Console coverage; fix anything not indexed. |
| 8 | Publish “invoice mistakes” tutorial. |
| 9 | Two Shorts from tutorial #2. |
| 10 | LinkedIn post #2 (privacy angle). |
| 11 | Reddit: answer 3 invoice questions, link only where relevant. |
| 12 | Pinterest: 3 QR pins. |
| 13 | Telegram poll: next tool. |
| 14 | Check analytics: which page gets the most engaged time? |
| 15 | Publish “compress without uploading” tutorial. |
| 16 | Two Shorts; post the best performer as a TikTok native. |
| 17 | LinkedIn carousel: “7 things every invoice needs”. |
| 18 | Pinterest: 3 password pins. |
| 19 | Guest comment / podcast pitch to one freelancer newsletter. |
| 20 | Telegram: before/after image compression demo. |
| 21 | Update the invoice page with one real FAQ from comments. |
| 22 | Publish “QR for Wi-Fi” tutorial. |
| 23 | Two Shorts. |
| 24 | LinkedIn post #3 (build-in-public lesson). |
| 25 | Pinterest: 3 date-difference pins. |
| 26 | Reddit/Facebook: answer 5 questions, no links unless asked. |
| 27 | Telegram: poll results + next tool announcement. |
| 28 | Publish a comparison: “Invoice tools: what you actually need”. |
| 29 | LinkedIn post #4 (checklist or customer question). |
| 30 | Monthly review: top 3 pages, top 3 videos, affiliate clicks, next month’s tool. |

---

## 9. What “working” looks like

Track weekly, not hourly:

| Metric | Where | First target (90 days) |
| --- | --- | --- |
| Indexed pages | Search Console | 45 / 45 |
| Organic impressions | Search Console | 5,000 / month |
| Organic clicks | Search Console | 300 / month |
| Invoice page sessions | Cloudflare Analytics | 150 / month |
| Affiliate clicks | affiliate dashboard | 20 / month |
| YouTube subscribers | YouTube Studio | 250 |
| Shorts views | YouTube / TikTok | 20,000 total |
| LinkedIn profile views | LinkedIn | +50 % |

If impressions rise but clicks do not, rewrite titles and descriptions. If clicks rise but the tool
is not used, watch a session recording or ask five people to complete the task while narrating.

---

## 10. Guardrails (the things that would undo the work)

- **Do not buy links or traffic.** A tools site lives on repeat use and search trust.
- **Do not publish AI-spun tool pages.** Thin pages dilute the whole domain.
- **Do not change publication dates without a real change.** The repo guard enforces real dates;
  keep the spirit of it.
- **Do not break the no-upload promise** for an ad or analytics script without updating the
  privacy page, the consent flow and the build guard together.
- **Do not put ads inside the tool workspace.** It is the one place where they would cost more
  trust than they earn.
- **Answer support email.** One real reply creates a user; a template creates a bounce.
