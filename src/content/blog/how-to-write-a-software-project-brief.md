---
title: How to Write a Software Project Brief a Developer Can Actually Quote
description: "A vague brief gets you a vague quote. Here is what to include in a project brief so developers can estimate it accurately and you can compare quotes fairly."
pubDate: 2027-07-12
tags: [project briefs, scoping, hiring, software contracts]
faq:
  - q: How long should a software project brief be?
    a: Long enough to answer the real questions, short enough that someone will actually read it. For a small project, two or three pages is often plenty. For something larger, it is fine to be longer, as long as it stays organised and specific rather than padded with generic background.
  - q: Do I need wireframes or mockups before writing a brief?
    a: Not necessarily, but any visual reference helps, even rough sketches or screenshots of things you like. A brief without any visual reference is harder to quote accurately for anything with a real user interface, since "a clean dashboard" means something different to every person who reads it.
  - q: What if I do not know all the technical details yet?
    a: That is normal and fine. A good brief describes the problem and the desired outcome clearly, and leaves the technical approach to the developer to propose. Trying to specify a technical solution you are not equipped to design usually causes more confusion than it prevents.
  - q: Should I send the same brief to every company I am getting quotes from?
    a: Yes, send the identical brief to everyone. This is the only way to compare quotes fairly. If you describe the project differently to each company, you are not really comparing quotes for the same thing, and differences in price will reflect that instead of real differences in value.
  - q: What is the biggest mistake people make writing a brief?
    a: "Describing features instead of the problem: listing what to build without saying why, so the developer has no way to judge whether a feature matters enough to get right or can be simplified. A brief that explains the goal behind each requirement lets a good developer suggest a better way to reach it."
  - q: Should a brief include a budget?
    a: Usually, yes. A budget range helps a vendor tell you honestly whether what you are asking for is realistic for that money, rather than quoting against an unknown number and guessing wrong in either direction. If you are worried about anchoring the quote too low, give a range rather than a single figure.
draft: false
---

A software developer cannot quote what they cannot picture. The single biggest cause of wildly different quotes for "the same project" is not dishonest pricing, it is that each company read a different project into the same vague description. A good brief fixes this before a single conversation happens. Here is what to actually put in one.

## Start with the problem, not the feature list

The most common mistake in a project brief is jumping straight to a list of features: "we need a login page, a dashboard, a payments section." That tells a developer what to build but not why, which means they cannot judge what actually matters or suggest a simpler way to solve the real problem.

Instead, describe the problem first. Who has it, what are they currently doing instead, and what does better look like for them. "Our sales team currently tracks leads in three different spreadsheets and loses track of follow-ups" explains far more than "we need a CRM," and it gives a developer room to propose the right-sized solution rather than guessing at one from a feature name alone.

## Describe who will use it and how

Different users need different things from the same system. Name the actual users: who they are, roughly how many there will be, and what they are trying to do when they open the thing you are building. A brief that says "internal staff will use this to log daily deliveries on a phone in a warehouse" gives a developer far more to work with than "users will interact with the system," and it will shape real decisions about design, performance and platform.

## List what the system needs to do, organised by priority

Once the problem and the users are clear, list the actual functionality. Group it roughly into:

- **Must have for a usable first version.** The things without which the system does not solve the core problem at all.
- **Important but not launch-blocking.** Genuinely useful, but something you could add after an initial version is live and working.
- **Nice to have.** Ideas worth mentioning so a developer knows where things might head, without expecting them in an initial quote.

This grouping does more than help pricing. It forces you to think honestly about what actually matters, which is often the most useful part of writing the brief in the first place.

## Include any constraints that are not negotiable

Say plainly if something is fixed and non-negotiable: a launch date tied to an external event, a specific platform you are already committed to, a regulatory requirement, an existing system it has to connect to, a budget ceiling. Constraints that surface halfway through a project are far more disruptive than the same constraints stated on day one, and they often change the right technical approach entirely.

## Say what "done" looks like

A brief without a clear definition of done invites disagreement later about whether the work is finished. Describe, in plain terms, what a working first version actually accomplishes. If there is a specific scenario that matters most, like a customer completing a purchase end to end, walk through it. This single addition resolves more ambiguity than almost anything else in a brief.

## Mention what already exists

If there is an existing system, even a rough or broken one, describe it: what it does, what is wrong with it, and whether any part of it needs to be kept, migrated or connected to. Developers quoting blind on what sounds like a greenfield project, when there is actually existing data or infrastructure involved, will miss real work in their estimate, and that gap tends to surface as a painful surprise later rather than a calm conversation upfront.

## What you can leave out

A brief does not need to specify the technology stack, the database design or the exact screen layouts, unless you have a genuine, informed reason to require something specific. Leaving the technical approach open lets a good developer propose the right tool for the job and gives you a useful early signal: how they think about the problem, not just whether they can follow instructions.

## A short checklist before you send it

- Does it explain the problem, not just the features?
- Does it name the real users and what they are trying to do?
- Are requirements grouped by priority, not just listed flat?
- Are any fixed constraints stated clearly?
- Is "done" described concretely?
- Does it mention any existing systems or data involved?

A brief built this way takes more effort upfront than firing off a quick email, but it pays that effort back immediately. You get quotes you can actually compare, developers who understand what they are pricing, and far fewer expensive surprises once work is underway.

## Related reading

- [Fixed Price vs. Time and Materials: Which Contract Type Fits Your Project](/blog/fixed-price-vs-time-and-materials-contracts/)
- [How to Structure a Software Contract to Protect Your Business](/blog/how-to-structure-a-software-contract/)
- [What a Realistic Project Timeline Looks Like vs. a Sales Promise](/blog/realistic-software-project-timeline-vs-sales-promise/)
- [Red Flags When Hiring a Freelance Developer](/blog/red-flags-hiring-a-freelance-developer/)

If you would like a second set of eyes on a brief before you send it out for quotes, or want help turning a rough idea into one, [get in touch](/contact/).
