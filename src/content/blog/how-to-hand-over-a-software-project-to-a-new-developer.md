---
title: How to Hand Over a Software Project to a New Developer Without Starting Over
description: "A practical checklist for handing over an existing software project so a new developer can actually pick it up, instead of quietly rebuilding it from scratch."
pubDate: 2027-07-24
tags: [handover, software contracts, due diligence, project management]
faq:
  - q: Is it ever actually necessary to rebuild a project from scratch?
    a: Occasionally, if the existing code is in genuinely poor condition or built on something no longer viable, like an unsupported platform. This is less common than it is claimed to be, though. A new developer recommending a full rebuild should be able to explain specifically why the existing code cannot reasonably be built on, not just that it would be easier to start fresh.
  - q: What is the single most important thing to get from the outgoing developer?
    a: "Full, working access to everything: the complete source code with its history, every account and credential involved, and enough documentation that a new developer is not guessing at how the system actually works. Missing any of these turns a handover into partial information, which a new developer will reasonably treat with caution."
  - q: How long should a proper handover take?
    a: It depends heavily on the size and age of the system, but for anything beyond a very small project, expect it to take real, dedicated time, not a single afternoon call. Rushing a handover to save a week often costs far more than a week later, once gaps surface during actual work.
  - q: Should the outgoing developer be paid for helping with the handover?
    a: Generally yes, if you are asking for their time and knowledge beyond simply handing over access that was always owed to you. A reasonable, modest arrangement for handover support, agreed in writing, tends to get better cooperation than assuming it should be free, especially if the relationship ended on anything less than perfectly amicable terms.
  - q: What if the outgoing developer is unresponsive or uncooperative?
    a: "Start with what you are contractually owed regardless of their cooperation: the source code and account access, if ownership was properly assigned in your original agreement. A new developer can usually work from code and access alone, even without active help from whoever built it, though the process will take longer and involve more investigation."
  - q: How do I know if a new developer is giving me an honest assessment of the existing code?
    a: Ask for specifics rather than a general verdict. A credible assessment identifies particular problems, explains why they matter, and distinguishes between things that are genuinely broken and things that are simply not how this developer would have built it. A vague, universally negative assessment with no specifics is worth a second opinion.
draft: false
---

Switching developers on an existing project is one of the moments where a software relationship is tested most directly. Do it well, and a new developer picks up roughly where the last one left off. Do it badly, and you end up quietly paying to rebuild something you already paid to build once, usually without anyone explicitly deciding that was the plan. Here is how to make sure the handover actually works.

## Start with what you are contractually owed

Before anything else, confirm what your existing agreement actually entitles you to: the source code, account access, and documentation. If ownership was properly assigned in the original contract, you are entitled to all of this regardless of how the relationship with the outgoing developer ended. Review that agreement before the handover conversation, not during a dispute, so you know exactly what you can insist on.

## Get the complete source code, with its full history

The most basic requirement is the actual code, in a form a new developer can genuinely work with, not a static snapshot or an exported copy with no history. Version history matters more than it might seem: it shows how the system evolved, what was tried and reverted, and often explains decisions that are not otherwise documented anywhere. A new developer working from code with no history is working with significantly less information than one working from a full repository.

## Transfer or document every account and credential

List every account involved in running the system: hosting, domain registration, third-party services, payment processors, analytics, anything the previous developer set up on your behalf. For each one, either transfer ownership directly to an account you control, or make sure you have full administrative access and the login details documented securely. A system where some accounts are still controlled by a developer who is no longer involved is a real operational risk, not just an inconvenience.

## Get documentation, even if it is informal

Formal, polished documentation is rare even on well-run projects, and that is fine. What actually matters is that a new developer has enough written explanation to understand how the system is structured, why particular decisions were made, and where anything unusual or non-obvious lives. Even a rough, informally written document covering these points is far better than nothing, and it is much easier to get before the relationship ends than after.

Ask specifically for:

- **An overview of the system's structure**, even a simple written description of its main parts and how they connect.
- **Setup and deployment instructions**, detailed enough that someone unfamiliar with the project could actually follow them.
- **Notes on anything unusual or workaround-driven**, since these are exactly the details a new developer is most likely to miss without being told.

## Arrange real overlap or handover time if at all possible

The single highest-value part of a good handover, where it is possible, is direct time between the outgoing and incoming developer, even a few focused conversations. Questions that would take days to resolve by reading code alone can often be answered in minutes by someone who actually built the thing. This is not always available, particularly if a relationship ended poorly, but it is worth asking for and, if needed, paying for directly.

## Let the new developer assess the code honestly before committing to a plan

Resist the urge to demand an immediate verdict on whether the existing code is "good" before a new developer has had real time to look at it properly. A rushed first impression is often wrong in either direction, too harsh because unfamiliar code always looks messier than code you wrote yourself, or too generous because real problems take time to surface. Give a reasonable, paid period for proper assessment before deciding on a path forward.

## Be alert to an incentive to recommend a rebuild

A new developer has a natural, understandable bias toward preferring to build something themselves rather than untangle someone else's decisions. This does not make every recommendation to rebuild wrong, sometimes it is genuinely the right call, but it is worth asking for specific reasons rather than accepting a general sense that starting over would be easier. A credible case for a rebuild names particular, serious problems, not just general distaste for someone else's approach.

## What a good handover actually saves you

Done properly, a handover means the money and time already spent on the existing system keep paying off instead of being effectively discarded. It takes real, deliberate effort, more than most people expect going in, but it is almost always cheaper than the alternative: a new developer quietly rebuilding from scratch because nobody gave them what they needed to do anything else.

## Related reading

- [How to Structure a Software Contract to Protect Your Business](/blog/how-to-structure-a-software-contract/)
- [Fixed Price vs. Time and Materials: Which Contract Type Fits Your Project](/blog/fixed-price-vs-time-and-materials-contracts/)
- [What to Ask a Vendor Before Signing an Annual Software Contract](/blog/questions-before-signing-an-annual-software-contract/)
- [What a Realistic Project Timeline Looks Like vs. a Sales Promise](/blog/realistic-software-project-timeline-vs-sales-promise/)

If you are planning a handover to a new developer, or inheriting a project and need an honest first assessment of what you are working with, [get in touch](/contact/).
