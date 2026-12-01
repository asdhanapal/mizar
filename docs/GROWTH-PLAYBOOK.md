# Growth playbook: zero-budget, ready to use

Everything here is legitimate and free. Nothing promises a rank or a result: it gives you assets and a
routine that produce leads over time. Replace anything in [square brackets] with your real details, and
never claim a client, number or result you cannot prove.

## 0. Switch on what the site already has

| What | Where | Effect |
|---|---|---|
| WhatsApp button | `src/site.ts` → `whatsapp: '91XXXXXXXXXX'` (country code + number, digits only) | A floating "WhatsApp us" button appears on every page and counts clicks |
| Analytics | `src/site.ts` → `analytics: { ga4: 'G-XXXX' }` **or** `{ plausibleDomain: 'skandava.com' }` | Counts visits, form sends, WhatsApp clicks, tool use. The privacy notice updates itself |
| Social profiles | `src/site.ts` → `social: ['https://linkedin.com/company/...', ...]` | Added to your structured data so Google connects your profiles to the site |
| Instant indexing (Bing and others) | run `npm run build && npm run indexnow` after each deploy | Tells IndexNow search engines about new/changed pages within minutes. (Google does not use IndexNow. Use Search Console for Google.) |
| Contact prefill | link to `/contact/?topic=demo`, `partner`, `website` or `marketing` | The message box is pre-filled, so more people finish the form |

---

## 1. Standard descriptions (paste into every listing)

**Short (about 150 characters)**
Skandava is an engineering-led team building custom software, websites, Android apps, CRM integrations, WhatsApp messaging and SEO for growing businesses.

**Medium (about 300 characters)**
Skandava is an engineering-led team based in Ashok Nagar, Chennai. We build SaaS products, websites, Android apps and CRM integrations, run cloud systems on AWS, and help businesses get found on Google. Our own product, CORE, records offline mobile calls and syncs them to your CRM.

**Long (about 700 characters)**
Skandava is an engineering-led team that builds technology and helps people find it. We design SaaS products and web applications, build fast and search-friendly websites, develop Android apps, connect websites, WhatsApp and phone calls to Salesforce, Zoho, HubSpot or custom CRMs, and run secure cloud infrastructure on AWS. Because engineers and marketers work together, your product, your website and your marketing fit together. Our own product, CORE, is an Android app that records calls made from agents' personal phones and syncs them to your CRM automatically. Talk to us at skandava.com for an honest view of scope, timeline and next steps.

---

## 2. Google Business Profile (service-area business)

> **Eligibility first.** Google only allows a profile for a business customers can visit, or one that travels to
> customers. Online-only is not eligible. A home office needs permanent fixed signage with the business name; a
> coworking desk needs signage and your own staff there in business hours; a virtual or mailing address is not eligible.
> You also need a real local phone number (not an automated menu). If you do not meet this, skip the profile and
> concentrate on the directories in section 7. Verify skandava.com in Search Console first (done): Google says that can
> allow instant verification.

- **Business name:** Skandava (exactly as on the website and logo, no keywords added: keyword-stuffed names get suspended)
- **Categories:** Software company (primary); add Web designer, Internet marketing service, Mobile app development company, Computer consultant if offered
- **Service area:** Ashok Nagar, Chennai and nearby areas you really visit (Google treats the service area as a soft hint and expects it within about 2 hours' drive). **Hide the address** (service-area business)
- **Website:** https://www.skandava.com/ (this exact address, the same on every listing)
- **Description:** use the Medium description above (limit 750 characters)
- **Services:** SaaS development, web development, SEO and digital marketing, WhatsApp business messaging, CRM integration, Android app development, cloud and AWS
- **Posts to publish weekly:** a new article, a free tool, a CORE tip. Add a "Book" or "Learn more" button
- **Reviews:** ask happy clients (message below). Reply to every review. Never buy or write your own reviews

---

## 3. CORE listings (search engines with buyers inside)

Create a listing on each of these. They rank for searches like "call recording Zoho CRM":

- Google Play (if CORE is published), Zoho Marketplace, HubSpot App Marketplace, Salesforce AppExchange
- Review sites: G2, Capterra, GetApp, Product Hunt (launch post)

**Title:** CORE: Auto Call Recorder and CRM Sync
**One line:** Records every call your agents make from personal phones and syncs it to your CRM.
**Description:** Your agents switched to personal phones because VoIP calls get flagged as spam. Now your CRM cannot see those calls. CORE runs quietly on the agent's Android phone. It detects each call, records it, uploads the audio to your own AWS S3 bucket and syncs the phone number, agent, lead ID, times, duration and recording link to your CRM. No action is needed from the agent. Works with Salesforce, Zoho, HubSpot or any CRM with an API. Recording laws differ by country and state, so make sure you obtain the consent required where you operate.
**Keywords to work in naturally:** call recording, sales call recorder, CRM call logging, Android, agents, S3, Zoho, HubSpot, Salesforce

---

## 4. LinkedIn: 8 post ideas (2 to 3 a week)

Write in your own voice. Use real examples. Add a short video or a screenshot where you can.

1. **The problem post:** "Why do sales agents switch to personal phones? Because VoIP calls get flagged as spam. Here is what it costs a business... [the CORE story]"
2. **Show the site:** screen-record the scrolling 3D site. "We built our own website with a 3D product story. Here is how it works." (your build is a real talking point)
3. **A plain-language answer:** "Website, web app or mobile app? Here is how to choose." (from the draft article)
4. **A checklist:** "7 reasons your website is not showing on Google."
5. **WhatsApp done right:** "How to market on WhatsApp without getting your number banned."
6. **A free tool:** "We made a free WhatsApp link and QR code generator." link to /tools/whatsapp-link-generator/
7. **Behind the build:** one lesson from a real project (what went wrong, how it was fixed)
8. **A question to your audience:** "What is the one thing you wish your CRM captured automatically?"

Post from the founder's profile as well as the company page. People engage with people.

---

## 5. Short videos (YouTube Shorts, Instagram Reels, LinkedIn video)

Videos often appear on Google page one for "how to" searches. Each is 30 to 60 seconds.

1. "Why your sales team's calls are invisible to your CRM" (30 s, screen demo of CORE)
2. "Website vs web app vs mobile app in 45 seconds"
3. "How to make a WhatsApp QR code in 20 seconds" (use the free tool)
4. "3 reasons your website is not on Google"
5. "What is SaaS? Explained for shop owners"
6. "How we build a scroll-animated website" (time-lapse of the 3D pages)

Title with the plain question people search. Put the site link in the description and pinned comment.

---

## 6. Messages to send (copy and edit)

**Ask a past client for a review (WhatsApp/email)**
Hi [name], hope [their business] is doing well. We would really value a short, honest review of working with us, for our Google profile. It takes two minutes: [review link]. If you are happy, a line about what we built and how it went would help other businesses like yours. Thank you!

**Ask for a testimonial and case study**
Hi [name], we are putting together a short case study about [project]. May we describe the problem, what we built and the outcome in your words, and use your company name and logo? We will send you the draft before it goes live.

**Ask for a referral**
Hi [name], we have space for one or two new projects. If you know a business that needs [software / a website / CRM integration / call recording], we would be grateful for an introduction. We will take good care of them.

**Agency or freelancer partnership**
Hi [name], we are an engineering team that builds software, integrations and Android apps. If your clients ever need development you do not do in-house, we would be glad to work behind the scenes or alongside you. We agree scope and terms in writing first. More at skandava.com/partners/

**CRM consultant**
Hi [name], you set up [Zoho/HubSpot/Salesforce] for clients. Our app CORE records agents' calls and syncs them to the CRM automatically. Would a short demo be useful for your clients? skandava.com/core/

---

## 7. Where to list the company (free)

Google Business Profile, Bing Places, LinkedIn company page, Clutch, GoodFirms, Sulekha, JustDial, IndiaMART (if relevant), Crunchbase, Wellfound, Yellow Pages India, local chamber or business association directories. Use the same name, website and email everywhere.

**Do the local ones first.** When we checked Google (20 Sep 2026), the results for "software company in ashok nagar chennai" were led
by Justdial and Sulekha listing pages, and "crm development company in chennai" also showed Justdial and F6S. Those listing pages are
themselves page-1 results, so a complete listing there can bring visitors before your own pages rank. Order: JustDial, Sulekha, F6S,
Clutch, GoodFirms, then the rest.

**The details to paste, identical everywhere** (this is what search engines compare):

| Field | Value |
|---|---|
| Name | Skandava |
| Website | https://www.skandava.com/ |
| Email | hariprasad@skandava.com |
| Phone | [add once you decide which number to publish, then use the same one everywhere] |
| Area | Ashok Nagar, Chennai, Tamil Nadu (no street address is published) |
| Categories | Software company; Web development; CRM software / integration; Mobile app development (pick the closest each site offers) |
| Description | the Medium description in section 1 |
| Services | SaaS development, website development, CRM integration and development, Android apps, WhatsApp business messaging, SEO and digital marketing, AWS cloud |

Rules for every listing: never invent clients, reviews or numbers; do not put keywords in the business name; do not create duplicate
listings for the same business; reply to every review. Account creation on these sites has to be done by you, with your own details.

---

## 8. Answering questions (Quora, Reddit, LinkedIn and Facebook groups)

- Search for the questions in section 3 of `SEO-PLAN.md` and answer them fully and honestly
- Give the useful answer first. Mention your site only when it genuinely helps, and say who you are
- Never post the same answer in many places, never use fake accounts, and follow each community's rules

---

## 9. Weekly routine (about 5 hours)

| Time | Task |
|---|---|
| 1 h | Publish or improve one article (review a draft, add a real example, publish) |
| 1 h | Two LinkedIn posts and one short video |
| 1 h | Answer 5 real questions in communities |
| 1 h | Outreach: 5 messages to past clients, partners or consultants |
| 1 h | Check Search Console and analytics; note what brought enquiries |

Every month: ask two clients for reviews, publish one case study, add or update one free tool.

---

## 10. What we will not do (and why)

Cloaking, hidden text, keyword stuffing, doorway pages, bought or exchanged links, fake or bought
reviews, mass-produced AI pages, and abusing Google's Indexing API for normal pages. These are named in
[Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) and can remove a
site from results. Fake reviews can also be illegal in many places. They put the whole business at risk for a short-lived gain.
