---
title: "Salesforce Lightning vs Classic: What Changes for Your Team"
description: "A plain breakdown of what actually differs between Salesforce Lightning and Classic, and what your team should expect when you switch."
pubDate: 2026-12-13
tags: [Salesforce, Lightning, Classic, migration]
related:
  href: /services/salesforce-implementation/
  label: See our Salesforce implementation service
faq:
  - q: Is Salesforce Classic still supported?
    a: Salesforce has been pushing all customers toward Lightning for years and keeps narrowing what Classic can do. New features are built for Lightning first, and many are never added to Classic at all. Treat Classic as a shrinking option, not a stable long-term home.
  - q: Will we lose any data moving from Classic to Lightning?
    a: No. Lightning and Classic are two interfaces sitting on top of the same underlying data and database. Switching the interface does not move, delete or change your records. What can go wrong is users getting confused by the new layout, not data loss.
  - q: Can some users stay on Classic while others use Lightning?
    a: Yes, this is possible through permission settings, and some businesses do run a mixed setup during a transition period. We would not recommend it as a permanent arrangement, because it means maintaining two sets of habits and sometimes two sets of page layouts.
  - q: Does switching to Lightning cost money?
    a: "Lightning itself is included in your existing Salesforce license. The cost is in the work: reviewing your current Classic setup, rebuilding page layouts as Lightning pages where needed, and training your team. That work varies a lot depending on how customized your org already is."
  - q: How long does a Lightning migration usually take?
    a: For a simple org with few customizations, a few weeks of review and testing is often enough. For an org with many custom Classic pages, Visualforce pages or heavy customization built years ago, it can take much longer, because some of that older work needs to be rebuilt rather than simply switched on.
draft: false
---

If you have used Salesforce for a few years, you have probably heard that Lightning is "the new version" and Classic is "the old one." That is roughly true, but it undersells what actually changes when a business moves between them. This post looks at what is genuinely different, what stays the same, and what your team should expect during the switch.

## It is the same data, a different interface

The first thing to understand is that Lightning and Classic are not two different products with two different databases. They are two different ways of looking at and working with the same Salesforce data. Your accounts, contacts, opportunities and custom objects do not change when you switch. What changes is how they are displayed, navigated and edited on screen.

This matters because it means switching is not a data migration in the risky sense. Nothing is lost or re-entered. The risk is entirely about how comfortable your team is with the new layout and workflow, not about the integrity of your records.

## What actually looks and works different

- **Navigation.** Lightning uses a left-hand app navigation bar with customizable tabs, instead of Classic's top tab strip. Users jump between "apps" (Sales, Service, and so on) rather than one flat menu.
- **Page layout.** Lightning pages are built from components you can arrange, including related lists, charts and custom panels, rather than Classic's fixed top-to-bottom page layout.
- **Lists and views.** Lightning list views support inline editing, kanban-style views for things like opportunity stages, and easier filtering without leaving the page.
- **Mobile.** The Salesforce mobile app is built for Lightning. Classic's mobile experience is limited and feels noticeably older.
- **Reports and dashboards.** Lightning dashboards are more visual and support more chart types, filtering and drag-and-drop editing than Classic's.
- **Speed of new features.** Salesforce builds new capability, including most AI-related features, for Lightning first. Some never reach Classic.

## What does not change

Your underlying data model, your automation (most Flows and Apex still work the same way under either interface), your integrations, and your reports' underlying logic generally carry over. The business rules you have built do not disappear; they are rendered through a different interface.

## Where teams actually struggle

In our experience, the technical switch is rarely the hard part. The hard part is habit. Salespeople who have clicked the same buttons in the same places for years feel slower in Lightning for the first few weeks, even though it is objectively not a harder system. Three things tend to cause friction:

- **Custom Classic pages that need rebuilding.** If your org has heavily customized Visualforce pages or old-style page layouts, some of that work genuinely needs to be redone as Lightning pages, not just switched on.
- **Muscle memory.** Buttons and fields that used to be in one spot move. This is a training problem, not a technical one.
- **Unused Lightning features.** Many teams switch interfaces but never turn on the Lightning features that would actually make their day easier, like kanban views or mobile offline access, because nobody showed them.

## A sensible way to approach the switch

- **Audit your Classic customizations first.** Know what is custom-built before you move, so nothing breaks silently.
- **Pick a pilot group.** Move a small team or department first, gather feedback, fix page layouts, then roll out wider.
- **Train around real workflows**, not a generic feature tour. Show your sales team how they will actually log a call or update a deal in Lightning, using their own data where possible.
- **Set a hard cutover date** once the pilot is stable. Running both interfaces indefinitely just delays the adjustment and adds maintenance overhead.

## Features that only exist in Lightning

Beyond the general interface improvements, a few specific capabilities simply do not exist in Classic at all. Lightning App Builder, which lets you assemble custom record pages from drag-and-drop components, has no Classic equivalent. Many of Salesforce's newer AI-assisted features, including anything related to generative assistance inside records, are built exclusively for Lightning. Path, which gives sales reps a visual guide through opportunity stages with guidance at each step, is Lightning-only as well. If your team has been working around the absence of these by building workarounds in Classic, moving to Lightning often removes the need for that workaround entirely.

## Is it worth the disruption

For almost every business still on Classic today, yes. Lightning is where Salesforce is investing, including most automation and reporting improvements. Staying on Classic does not avoid change forever, it only delays it while the gap between what Classic can do and what Lightning can do keeps widening.

The disruption is real but temporary, and it is smaller than most teams fear once they see that their data and core processes are untouched.

## Related reading

- [How to Clean Up a Messy Salesforce Org Before Re-Implementing](/blog/clean-up-messy-salesforce-org-before-reimplementing/)
- [How Lead Scoring Works in Salesforce and When It's Worth Setting Up](/blog/how-lead-scoring-works-in-salesforce/)
- [How to Choose a Salesforce Implementation Partner](/blog/how-to-choose-a-salesforce-implementation-partner/)
- [Migrating From Spreadsheets to Salesforce Without Losing Your Sales Team](/blog/migrating-spreadsheets-to-salesforce-without-losing-sales-team/)

If you are planning a move from Classic to Lightning, or inherited a Classic org and are not sure what shape it is in, [talk to us](/contact/) about a review before you start.
