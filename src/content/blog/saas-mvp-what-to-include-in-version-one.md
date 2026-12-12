---
title: "SaaS MVP: What to Actually Include in Version One"
description: "A practical guide to deciding what belongs in a SaaS MVP, what to leave out, and how to avoid building a version one that tries to do too much."
pubDate: 2027-01-27
tags: [SaaS, MVP, product]
related:
  href: /services/saas-development/
  label: See our SaaS development service
faq:
  - q: What does MVP actually stand for in SaaS?
    a: Minimum viable product. It means the smallest version of your product that real customers can use to get real value, not a rough sketch and not the full vision. The word "viable" matters as much as the word "minimum."
  - q: Should an MVP include billing from day one?
    a: Usually not real automated billing. Many SaaS founders charge their first customers manually, by invoice or a simple payment link, and only build proper subscription billing once pricing has settled down and there are enough customers to justify it.
  - q: How many features should a SaaS MVP have?
    a: As few as possible while still solving the core problem end to end. A useful test is whether a customer could complete their main task without you stepping in to help. If yes, you likely have enough. If no, something essential is missing.
  - q: Is it okay for an MVP to have manual steps behind the scenes?
    a: Yes, and it is common. Many early SaaS products run partly on manual work, scripts or spreadsheets behind a clean-looking interface. This is fine as long as it does not visibly break the customer's experience, and you know it will not scale past a certain point.
  - q: When should I add features beyond the MVP?
    a: Once real paying customers are asking for them, not before. Early feature requests from unpaid users or people who have not committed money are a much weaker signal than requests from customers who are already paying and using the product regularly.
---

The biggest mistake founders make with a SaaS MVP is treating it as a smaller version of the full product, instead of a focused answer to one specific question: will people actually use and pay for this? Getting version one right means being ruthless about what goes in, and comfortable leaving out things that feel important but are not needed yet.

## Start with the one job it has to do

Every SaaS product eventually does many things. Your MVP should do one thing, end to end, reliably. Before writing a feature list, write down the single core workflow a customer needs to complete to get value from your product. Everything in the MVP exists to support that workflow. Everything else is a candidate for later.

If you cannot describe that one workflow in two or three sentences, the product is not focused enough yet to start building.

## What usually belongs in version one

- **The core workflow itself.** Whatever the product's main job is, built properly, not as a rough approximation.
- **Basic accounts.** Sign-up, login and a way to reset a password. Simple, not elaborate.
- **Just enough data handling.** Customers need to trust that what they put in stays safe and comes back correctly. This is not optional, even in an MVP.
- **A way to get paid.** Not necessarily automated subscription billing, but some way to collect money, even if it is a manual invoice or a payment link for the first customers.
- **Minimal but honest error handling.** If something fails, the customer should see a clear message, not a blank screen or a confusing crash.

## What usually does not belong in version one

- **Admin dashboards with every possible report.** Build the one or two reports your first customers actually ask for.
- **Deep customisation and settings.** Every toggle you add is a toggle you have to maintain, test and explain. Early customers mostly want the product to just work, not to configure it.
- **Integrations with every other tool.** Pick the one integration your early customers actually need, not the ten they might theoretically want.
- **Multi-language support, unless your first customers need it.** This can usually be added later without a rebuild, as long as you do not hardcode text badly from the start.
- **A polished mobile app**, if the core workflow works fine on a responsive web page. A native app is a separate, serious investment that is rarely justified before you have paying customers on the web.

## Manual work behind the scenes is allowed

Some of the best-known SaaS products started with manual processes hidden behind a simple interface. A founder might personally review every submission for the first few weeks, or run a script by hand to generate a report that will later be automated. This is a reasonable way to test demand without building the full automated system too early.

The only rule is honesty with yourself about where the limits are. Manual work is fine for ten customers. It usually is not fine for a hundred. Know roughly where that line is for your product, and have a plan for what happens when you reach it.

## Build for learning, not for scale

An MVP is not the place to solve problems you do not have yet. Worrying about how the system will handle ten thousand customers before you have ten is a common and expensive distraction. Build the simplest version that works correctly for the handful of customers you actually have, and revisit scale questions when real usage gives you real numbers to plan around.

This does not mean ignoring good practice. Basic security, reasonable data handling and a codebase that is not actively hostile to future changes still matter from day one. It means not over-engineering for a future that has not arrived.

## How to know when version one is ready

A few honest questions help:

1. Can a real customer complete the core workflow without you personally stepping in to help?
2. Does the product handle their data safely and correctly, every time?
3. Is there a way for them to pay you, even if it is not fully automated yet?
4. Have you deliberately left out everything that is not required for the above three?

If the answer to the first three is yes, you are probably further along than you think. If you are still adding features because they "might be needed," that is usually a sign the MVP has already grown past what it needs to be.

## What comes after the MVP

Once real customers are using version one, the next decisions should come from what they actually do and ask for, not from your original feature list. Features that seemed essential at the planning stage are often untouched once customers are live, while small frustrations nobody predicted turn out to matter far more.

## Related reading

- [Building a SaaS Admin Panel: What It Needs From Day One](/blog/building-a-saas-admin-panel-from-day-one/)
- [What a SaaS Product Roadmap Should Actually Look Like in Year One](/blog/saas-product-roadmap-for-year-one/)
- [Building a SaaS Product With a Small Team: What to Outsource First](/blog/building-saas-with-a-small-team-what-to-outsource/)
- [CRM or Custom-Built Lead Tracker: How to Choose](/blog/crm-vs-custom-lead-tracker/)

If you are deciding what belongs in your first version and want a second opinion from people who have scoped MVPs before, [talk to us](/contact/) about your idea.
