---
title: "Core Web Vitals Explained in Plain English"
description: "What Core Web Vitals actually measure, the specific thresholds Google considers good, and what usually causes a site to fail each one."
pubDate: 2027-04-30
tags: [Core Web Vitals, page speed, SEO]
related:
  href: /services/web-development/
  label: See our web development service
faq:
  - q: Where do I actually check my Core Web Vitals scores?
    a: Google Search Console's Core Web Vitals report shows real data from actual visitors over time. Google PageSpeed Insights gives both real visitor data, when enough exists, and a lab test for individual pages on demand.
  - q: Is lab data or real visitor data more accurate?
    a: Real visitor data, sometimes called field data, is more accurate, because it reflects actual devices and connections people use. Lab data is useful for testing changes before they go live, since it is available immediately rather than waiting for enough real visits to accumulate.
  - q: Do Core Web Vitals matter for every single page on my site, or just key ones?
    a: Google evaluates groups of similar pages, not only individual ones, so a template-level issue affecting many pages at once tends to matter more in practice than an isolated issue on one unusual page.
  - q: Can a site with good Core Web Vitals still rank poorly?
    a: Yes. Core Web Vitals are one signal among many, and strong content, relevance and credibility can outweigh page experience. Good scores remove a barrier, they do not replace the need for genuinely good content.
  - q: How often do Core Web Vitals thresholds change?
    a: Google has adjusted the specific metrics and thresholds before, such as replacing an earlier metric with Interaction to Next Paint. It is worth checking Google's own guidance periodically rather than assuming the numbers never change.
draft: false
---

Core Web Vitals is Google's attempt to turn the vague idea of a website "feeling fast" into specific, measurable numbers. The names sound technical, but each one maps to something any visitor would notice and feel, even without knowing the official term for it. Here is what each measures, in plain language, and what tends to cause problems.

## Largest Contentful Paint (LCP): how long until the main content shows up

LCP measures the time it takes for the largest, most prominent piece of content on a page, often a hero image or a main headline, to finish rendering and become visible. This roughly matches what a visitor experiences as "how long until the page actually shows me something."

**Google's guidance:** aim for LCP at or under about 2.5 seconds for a good experience.

**Common causes of a slow LCP:**

- Large, uncompressed images used as the main visual element.
- Slow server response times before anything can even start loading.
- Render-blocking scripts or styles that delay the whole page.
- Fonts that take time to load before text can display properly.

## Interaction to Next Paint (INP): how quickly the page responds when touched

INP measures how long a page takes to visibly respond after someone clicks, taps or otherwise interacts with it. A page can look fully loaded and still feel frustrating if it freezes or lags the moment someone actually tries to use it, and INP is built specifically to catch that experience.

**Google's guidance:** aim for INP at or under about 200 milliseconds for a good experience.

**Common causes of poor INP:**

- Heavy JavaScript running on the main thread, blocking the browser from responding to input.
- Too many third-party scripts, such as chat widgets or ad tags, competing for the same processing time.
- Complex interactive elements that were not built with performance in mind.

## Cumulative Layout Shift (CLS): how much content jumps around unexpectedly

CLS measures unexpected movement of content while a page loads or while someone is using it. The classic frustrating example is a button that shifts position just as someone tries to tap it, often because an image or an ad loaded in above it without reserved space.

**Google's guidance:** aim for CLS at or under about 0.1 for a good experience.

**Common causes of poor CLS:**

- Images or embedded videos with no reserved space before they load.
- Ads or embeds injected into the page after the initial layout settles.
- Web fonts that load late and change the size or spacing of visible text.
- Content, such as cookie banners, inserted dynamically above existing content.

## Why Google treats these as part of ranking

Google has stated that page experience, including these specific measures, is one of the signals used in search ranking, as part of a broader goal of rewarding pages that are genuinely pleasant to use, not only pages that are technically relevant to a search. It is one signal among many rather than an overriding factor, but on competitive searches where content quality is similar, it can be the difference that tips a ranking one way or the other.

## Where to actually check your scores

Google Search Console's Core Web Vitals report shows real visitor data gathered over time, grouped by similar types of page rather than listing every single URL. Google PageSpeed Insights lets you test an individual page on demand and shows both real visitor data, when enough exists, and a lab-based test that works even for a brand-new page with no visitor history yet.

## How Core Web Vitals get assessed across a site

Google does not judge every single URL on a site in isolation when assigning a pass or fail status. Instead, it groups similar pages together, such as all product pages on an ecommerce site, or all blog posts on a content site, and assesses the group as a whole once enough real visitor data accumulates. This matters practically, because it means a handful of unusually slow outlier pages will not necessarily drag down how a whole group is judged, while a genuine, shared template problem affecting most pages in a group will show up clearly across the whole set rather than hiding in a single page's results.

It also explains why a brand-new page sometimes shows no Core Web Vitals data at all for a period of time. Google needs enough real visits to that page, or to similar pages sharing its template, before it has enough data to report a reliable result, which is a normal, temporary gap rather than a sign of a problem.

## A sensible order for fixing problems

Start with whichever metric is failing for the most pages at once, since a shared template issue affecting many pages is worth more to fix than a single unusual page. Image optimisation and reducing unnecessary third-party scripts tend to improve both LCP and INP simultaneously, which makes them a reasonable starting point for most sites with multiple Core Web Vitals issues at once.

## Related reading

- [Why Page Speed Affects SEO More Than Most Businesses Realize](/blog/page-speed-and-seo/)
- [Backlinks Explained: What Actually Helps and What Google Penalizes](/blog/backlinks-explained/)
- [Content Marketing vs Paid Ads: Where Should a Small Budget Go First](/blog/content-marketing-vs-paid-ads/)
- [Google Business Profile: The Most Underused Free SEO Tool](/blog/google-business-profile-seo/)

If you want your site's actual Core Web Vitals measured and explained in plain terms, [talk to us](/contact/).
