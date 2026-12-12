---
title: "How to Audit Your Own Website's SEO Without Paying Anyone"
description: "A step-by-step way to check your own site's SEO using free tools, covering indexing, speed, content and basic technical health."
pubDate: 2027-05-01
tags: [SEO audit, SEO, website]
related:
  href: /services/seo-digital-marketing/
  label: See our SEO and digital marketing service
faq:
  - q: How long does a basic SEO audit actually take?
    a: A reasonable first pass using the steps here takes a few hours for a small site, spread across checking indexing, speed, content and basic technical settings. A thorough audit of a larger site naturally takes longer.
  - q: Do I need to pay for tools to audit my own site?
    a: No, for a solid first pass. Google Search Console, Google PageSpeed Insights, and Google's Rich Results Test are all free and cover most of what a basic audit needs.
  - q: What should I do once I find problems?
    a: Prioritise issues that affect the most pages or the most important pages first, such as a sitewide speed problem or a blocked section of the site, over small issues affecting a single minor page.
  - q: Can I break something by trying to fix issues myself?
    a: It is possible, particularly with technical changes like editing robots.txt or redirect rules. Back up any file you plan to change, and if you are unsure, have a developer review the specific fix before it goes live.
  - q: Should I still get a professional audit even after doing this myself?
    a: A self-audit is genuinely useful and catches real issues, but a professional review can go deeper into technical configuration and competitive context that free tools alone will not fully surface.
draft: false
---

A proper SEO audit does not require an expensive tool subscription or specialist training to get started. A business owner willing to spend a few focused hours can check most of the things that actually matter, using free tools that are either already available or take minutes to set up. Here is a practical way to do it yourself.

## Step one: confirm Google can actually find your site

Type `site:yourwebsite.com` into Google, replacing it with your real address. If pages come back, your site is at least partly indexed. If nothing comes back at all, something is seriously wrong and needs attention before anything else matters.

In Google Search Console, the Pages report under Indexing shows exactly which pages are indexed and, importantly, which ones are not, along with the reason why. Pay particular attention to any pages marked as blocked or excluded that you actually want found.

## Step two: check for anything blocking search engines

Visit `yourwebsite.com/robots.txt` directly in a browser and read through it. Look for any line that says `Disallow: /` on its own, which blocks the entire site, or specific disallowed paths that should actually be visible. In Search Console, use the URL Inspection tool on a few key pages to confirm they are not unexpectedly marked as blocked.

## Step three: test speed and Core Web Vitals honestly

Run your home page and two or three other important pages through Google PageSpeed Insights. Note the Core Web Vitals scores, and pay attention to the specific suggestions it offers, which are usually concrete and actionable rather than vague. Also simply open your site on your own phone over ordinary mobile data. If it feels slow to you personally, it is slow.

## Step four: review your most important pages against a basic checklist

For your key pages, those most directly tied to enquiries or sales, check:

- **Title tag:** does it clearly describe the page and include the natural main topic.
- **Meta description:** does it make someone want to click, and is it a sensible length.
- **One clear H1:** is there a single, clear main heading.
- **Real, specific content:** does the page actually answer a real customer question, or does it stay vague.
- **Working internal links:** do links to other pages on your own site actually work.

## Step five: check your Google Business Profile, if relevant

If your business has a physical location or serves a specific area, confirm your Google Business Profile is claimed, verified, and accurate: correct address or service area, correct hours, a sensible primary category, and at least some genuine photos rather than none at all.

## Step six: look for broken links and obvious errors

Search Console's Pages report also flags server errors and other crawl issues. Click through your own site's main navigation yourself and note anything broken, any page returning an error, or any link pointing somewhere clearly wrong. These are often simple to fix once found, but easy to miss without deliberately looking.

## Step seven: do a basic competitor comparison

Search for your most important target phrases and look honestly at what currently ranks above you. Note whether those pages are longer, more specific, better structured, or simply from a more established site. This will not give you a precise action plan, but it gives honest context for how realistic a particular target actually is right now.

## What a self-audit will not fully catch

Some things are genuinely harder to assess without specialist tools or experience: a full technical crawl identifying every broken or duplicate page across a large site, a thorough backlink profile review, or deeper structured data validation across many page types. A self-audit is a legitimate first pass, not necessarily the final word, especially for a larger or more complex site.

## Step eight: check how the site looks to search engines directly

Use the URL Inspection tool in Search Console to view a page the way Google actually sees it, including the rendered HTML it crawled. This occasionally reveals surprises, such as content that depends on a script failing to load properly for a crawler, even though it displays fine in an ordinary browser. It is a step many self-audits skip entirely, since it requires looking at a page from an unfamiliar angle, but it can catch problems that a normal visual check of the site would never surface.

## Keep a simple record for next time

Whatever you find, write it down somewhere you will actually look again, with the date you checked. An SEO audit is more useful as a recurring habit than a single event, since new issues can appear after a redesign, a plugin update, or simply as a site grows larger over time. A simple running document comparing this audit to the next one you do, perhaps a few months later, makes it much easier to see whether things are actually improving or quietly sliding backward.

## Turning findings into action

Write down what you actually found, prioritise anything blocking indexing or affecting many pages at once, and work through the rest in order of how directly it affects your most important pages. This alone puts most small businesses well ahead of where they started.

## Related reading

- [Common Mistakes Businesses Make When Hiring an SEO or Marketing Agency](/blog/mistakes-hiring-digital-marketing-seo-agency/)
- [Why Page Speed Affects SEO More Than Most Businesses Realize](/blog/page-speed-and-seo/)
- [Technical SEO Basics Every Business Owner Should Actually Understand](/blog/technical-seo-basics-for-business-owners/)
- [Website Speed: What Actually Slows Sites Down (and What Doesn't)](/blog/website-speed-what-actually-matters/)

If you want a second, more thorough look at what you found, or help fixing the issues properly, [talk to us](/contact/).
