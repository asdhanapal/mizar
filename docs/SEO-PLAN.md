# SEO plan for skandava.com

Goal: be found on Google for **every kind of search**, including plain-language searches from
non-technical people, for all four offers (SaaS, digital marketing/SEO, web development, CORE), in
**one city or region**: Ashok Nagar, Chennai, Tamil Nadu.

No one can guarantee rankings. Google itself says changes can take from hours to several months. This plan
removes obstacles, gives Google real content to show, and lets you measure progress.

---

## 1. Where the site is today (measured 20 Sep 2026)

Lighthouse, mobile test, production build:

| Page | Speed | Accessibility | Best practices | SEO |
|---|---|---|---|---|
| Home | 92 | 100 | 100 | 100 |
| Web development page | 97 | 100 | 100 | 100 |
| Contact | 100 | 96 | 100 | 100 |

Already in place: unique title and description on every page, one `h1` per page, canonical URLs, Open Graph
tags, sitemap, `robots.txt`, RSS feed, structured data (Organization, WebSite, Service, FAQPage, BreadcrumbList,
SoftwareApplication, BlogPosting), real text in HTML (Google reads everything even though the 3D is a
layer on top), fast pages, no broken internal links.

Lighthouse SEO 100 only checks the technical basics. It does not mean you will rank. Ranking comes from the work below.

---

## 2. Who searches, and what they type

Non-technical owners do not search for "multi-tenant SaaS architecture". They type their problem.
Every page and article should answer one of these in plain words.

| Offer | Plain-language searches (examples) | Page that targets it |
|---|---|---|
| **Web development** | "website for my business", "how much does a website cost", "website or app which do I need", "make a website for my shop" | `/services/web-development/`, article: *Website, Web App or Mobile App* |
| **Digital marketing / SEO** | "why is my website not on google", "how to get customers online", "SEO for small business", "digital marketing company" | `/services/seo-digital-marketing/`, article: *Why Is My Website Not Showing on Google?* |
| **WhatsApp marketing** | "whatsapp marketing for small business", "send bulk whatsapp messages safely", "whatsapp business api" | `/services/whatsapp-messaging/`, article: *WhatsApp Marketing for Small Business* |
| **SaaS development** | "what is saas", "build software for my business", "app development for startup" | `/services/saas-development/`, article: *What Is SaaS?* |
| **CORE call recorder** | "record calls of sales team", "call recording app for android", "sales call recording crm" | `/core/`, article: *How to Record Sales Calls and Stay Within the Law* |
| **Cloud / AWS** | "move my website to aws", "cloud hosting for business" | `/services/cloud-aws/` |

Search volumes are **not** listed because I do not have real data. Check the exact words and volumes in
Google Keyword Planner (free with a Google Ads account) and, once live, in Search Console.

### The city (done, 20 Sep 2026)
Chennai and Ashok Nagar are in `src/site.ts` (`location`, `areaServed`) and appear in the home page title and
intro, the web, SaaS and CRM service descriptions, the footer, About, Contact and the structured data.
No street address or postcode is published. Do not create one near-duplicate page per service per area:
that is the "doorway" pattern Google's spam policy penalises.

**What the Chennai results looked like (checked in Chrome, 20 Sep 2026):**
- "web development company in chennai": crowded. Agency pages, DesignRush, list articles and a map pack led by firms with 91 and 130 reviews and 15+ years.
- "software company in ashok nagar chennai": weak. Justdial and Sulekha listings, small company sites and an old Scribd PDF hold page 1. The map pack had one firm with 1.8K reviews and one with 16.
- "crm development company in chennai": mixed. Agency pages, LinkedIn, Justdial and F6S, with a map pack led by firms with 804 and 133 reviews.

So the neighbourhood search is the realistic first win, and directory listings (Justdial, Sulekha, F6S) are themselves page-1 results you can get into for free.

---

## 3. Content: five draft articles (in `src/content/blog/`)

All five are written in plain language, without invented statistics or client claims, and are marked
`draft: true`. Drafts appear only when you run `npm run dev`. They are **not** in the live site until you publish.

| # | Article | Main question it answers |
|---|---|---|
| 1 | Why Is My Website Not Showing on Google? 7 Reasons | why can't people find my site |
| 2 | WhatsApp Marketing for Small Business, Without Bans | how do I market on WhatsApp safely |
| 3 | What Is SaaS? A Plain-English Guide for Owners | what is SaaS, buy or build |
| 4 | Website, Web App or Mobile App: Which Do You Need? | which one should I get |
| 5 | How to Record Sales Calls and Stay Within the Law | how do I record my team's calls |

**To publish an article:** review and edit it, change `draft: true` to `draft: false` (or delete the line),
set a real `pubDate`, and deploy. The blog list, the article page, the sitemap and the RSS feed update themselves.

**Review checklist for each article:** every claim is true for your business; no promises you cannot keep;
add your own experience and examples (Google rewards first-hand detail); check any legal wording with a lawyer.

**Next articles to write (ideas):** how much a website costs (factors, not made-up prices), how to choose a
web developer, how a small shop can get customers from Google, WhatsApp vs email marketing, what a CRM is and
whether you need one, how to know if your SEO agency is working.

---

## 4. Technical to-do (I can do these)

- [x] Titles and descriptions the right length, no repeated brand
- [x] Page speed on phones (3D loads after the page, in small steps; weak phones get a lighter layout)
- [x] Links inside text underlined (accessibility)
- [x] RSS feed and draft system for articles
- [x] Add the city to titles, intros and `areaServed`
- [x] `lastmod` dates in the sitemap, taken from each page's source file (`scripts/lastmod.mjs`)
- [x] Linked entity graph: the organisation lists every service, and each service page defines the same Service id
- [x] Service pages automatically list the articles that point to them
- [x] `npm run seo:check` after a build: titles, descriptions, canonicals, h1, alt text, JSON-LD, broken links, orphans
- [x] Free tool: build vs buy calculator (`/tools/build-vs-buy-calculator/`)
- [x] `npm run speed-study` measures other sites' speed for original research (`docs/speed-study/`)
- [x] `npm run gindex` (opt-in) asks Google to crawl pages sooner. Unsupported by Google for normal pages, and it does not improve ranking
- [ ] Article `dateModified` when you update a post (set `updatedDate` in the article)
- [ ] Add author bylines with real names and short bios (needs real people's details)
- [ ] Internal links: link each article to its service page and each service page to its articles (done for the first five drafts; repeat for new ones)
- [ ] Product schema details for CORE (price/plan info) if you publish pricing

---

## 5. Off-site to-do (only you can do these: they need your accounts)

1. **Google Search Console** (free): add `skandava.com`, verify ownership (DNS record at GoDaddy),
   submit `https://skandava.com/sitemap-index.xml`. This is the single most important step.
2. **Bing Webmaster Tools** (free): import from Search Console in one click.
3. **Google Business Profile**: only if you meet Google's eligibility rules. The business must have a place
   customers can visit, or travel to customers. Online-only is not eligible. A home office needs permanent fixed
   signage with the business name; a coworking desk needs signage and your own staff there in business hours;
   a virtual or mailing address is not eligible. A service-area business may hide its address (service area within
   about 2 hours' drive). The name must be the real name ("Skandava", nothing added), and you need a real phone
   number (not an automated menu) and one website address. Verify skandava.com in Search Console first: Google says
   that can allow instant verification. Otherwise expect phone, email, video or postcard. Ask happy customers for honest
   reviews. Never buy or offer rewards for them.
4. **Directories and listings**: list the business on reputable Indian business directories and
   industry lists. Keep name, email and phone identical everywhere.
5. **Links from other sites**: ask partners, clients and suppliers to mention you (your client logos on
   their sites, case-study links). Write guest articles. Do not buy links.
6. **Case studies**: with each client's permission, one short page per project (problem, what you built, result). These are the strongest trust signals you can add.
7. **Make sure only one version of the site is live**: `https://skandava.com` should be the one address;
   `www` and `http` should redirect to it (set at the host).

---

## 6. Measuring progress

Check monthly, in Search Console (once it has data):

- **Impressions and clicks** for each page (are you appearing, are people clicking?)
- **Queries** you appear for (are they the plain-language ones we targeted?)
- **Average position** for those queries
- **Pages indexed** (all 14 live pages should be indexed)
- **Contact form enquiries** (the real goal)

Realistic expectations: indexing in days to weeks; first impressions in weeks; meaningful positions for
competitive terms in months. Local and niche searches (like CORE) usually move faster than broad ones.

---

## 7. First 30 days

| Week | Do |
|---|---|
| 1 | Confirm city; set up Search Console and submit the sitemap; verify the one-address redirects; finish Resend mail so enquiries arrive |
| 2 | Review and publish articles 1 and 2; add the city to the site |
| 3 | Review and publish articles 3 to 5; create the Google Business Profile |
| 4 | Ask for the first reviews and links; check Search Console; plan the next three articles from the queries you see |


---

## 8. Growth toolkit added later

See `GROWTH-PLAYBOOK.md` for ready-to-paste listing copy, LinkedIn and video ideas, outreach messages and the weekly routine. On the site: a WhatsApp link and QR generator and a UTM builder (`/tools/`), "In short" answers on every service page for search snippets and AI assistants, CRM-specific answers on the CORE page, a partners page, three new service pages (CRM integration, Android apps, IT services), click tracking and an optional WhatsApp button (`src/site.ts`), and IndexNow (`npm run indexnow` after each deploy).

---

## 9. Live audit of www.skandava.com (20 Sep 2026) and what was done

**Good:** all 21 pages have one h1, sensible titles and descriptions, image alt text, valid schema and the Chennai
address. Lighthouse on the live site: home 89 / 100 / 100 / 100 (performance, accessibility, best practices, SEO), a service
page 93 / 100 / 100 / 100. Page weight fell from 10.5 MB (old deploy) to 0.23 MB, LCP 1.1 s.

**Problems and status:**
| # | Problem | Status |
|---|---|---|
| 1 | Canonicals, sitemap and schema use `skandava.com`, but `skandava.com` 307-redirects to `www.skandava.com`. Google already indexes the home page under one host and About under the other. | **You:** in Vercel > Project > Settings > Domains, make `skandava.com` the production domain (no redirect) and set `www.skandava.com` to redirect to it with status **308**. No code change needed. |
| 2 | Google still shows the old site: 3 pages only, a title with the typo "Digitial", and `/works` (now a 404). | **Done in code:** `/works` redirects to `/`. **You:** verify the domain in Search Console, submit `sitemap-index.xml`, request indexing for the home, services, contact and about pages. |
| 3 | `/about` and `/about/` both return 200. | **Done in code:** `vercel.json` redirects each page's no-slash address (308). Listed page by page, because a blanket rule would break `/api/contact`. |
| 4 | Total blocking time 427 ms on the home page (the 3D scene). The scene already loads after the page is idle, so this is the scene running. | Left as is. Reducing it means loading the 3D later, which changes the design. |
| 5 | Short `/partners/` title, minimal security headers. | **Done in code.** |

Run `npm run vercel-config` after adding a page. `npm run seo:check` warns if a page is missing its redirect.
After the domain change, run `npm run indexnow` so Bing learns the new pages.
