---
title: "Lead Routing Rules: How to Make Sure No Enquiry Gets Missed"
description: "A missed lead is a lost sale before the conversation even starts. Here is how to design CRM lead routing rules that catch every enquiry."
pubDate: 2027-01-13
tags: [CRM, leads, sales]
related:
  href: /services/crm-integration-development/
  label: See our CRM integration service
faq:
  - q: What is lead routing?
    a: Lead routing is the process of deciding which salesperson or team gets a new lead once it comes in, and getting it to them automatically rather than relying on someone to notice and assign it manually.
  - q: What is the simplest lead routing method?
    a: Round-robin assignment, where new leads are distributed evenly across available reps in turn, is the simplest method to set up and works reasonably well for teams where every rep can handle any lead equally well.
  - q: How do I handle leads that come in outside office hours?
    a: Decide this deliberately rather than letting it default to whatever happens. Options include routing after-hours leads to a rep in a different time zone, holding them in a queue with an automatic acknowledgment to the customer, or alerting an on-call person for urgent cases.
  - q: Should bigger leads go to more experienced reps automatically?
    a: Many teams do route this way, often based on company size, deal value estimate, or a lead score, sending higher-value leads to senior reps. This works well if the criteria used to estimate value are reasonably reliable; a bad scoring model routes leads just as badly as no rule at all.
  - q: What happens if a rep doesn't respond to a routed lead in time?
    a: "A good routing setup includes an escalation rule: if a lead is not actioned within a set time, usually a few minutes to a few hours depending on the business, it should automatically reassign or alert a manager, rather than sitting untouched indefinitely."
draft: false
---

A lead that sits unassigned for a day is, for most businesses, a lead that is already cooling off. Lead routing rules decide what happens the moment an enquiry comes in, and getting them right is one of the more underrated ways to improve sales results without spending anything on more leads.

## Why routing matters more than it seems

Response speed has a well-documented relationship with conversion in most industries: enquiries contacted quickly convert at meaningfully higher rates than ones that sit for hours or days. Routing is the mechanism that determines how fast that first contact actually happens. A great sales team with a broken routing process still loses leads to slow response time.

## Common routing methods

There is no single "correct" routing method. The right one depends on your team structure and how leads differ from each other.

- **Round-robin.** New leads are distributed evenly, in turn, across available reps. Simple to set up and fair in terms of workload, works best when every rep can handle any lead equally well.
- **Territory-based.** Leads are routed based on geography, assigned to whichever rep covers that region. Common for field sales or businesses with regional account ownership.
- **Skill or product-based.** Leads are routed based on what they are interested in, to whichever rep or team specializes in that product or service.
- **Value-based.** Leads are scored or sized, with higher-value leads routed to more senior or experienced reps. This depends on having a reasonably reliable way to estimate value at the point of routing.
- **First-available.** Leads go to whichever rep is currently free, which works well for high-volume inbound teams like live chat or phone queues.

Many businesses combine two methods, for example territory first, then round-robin within that territory.

## Building in the safety net

Even a well-designed routing rule needs a backstop for when something goes wrong:

- **Escalation on no response.** If a lead sits unactioned for a set time, it should automatically reassign to someone else or alert a manager, rather than quietly waiting forever.
- **Fallback for unavailable reps.** If the assigned rep is on leave or otherwise unavailable, the rule needs a defined next step, not a dead end.
- **After-hours handling.** Decide deliberately what happens to leads that arrive outside working hours: a queue with an automatic acknowledgment, routing to a different time zone, or an on-call alert for urgent cases.
- **Visibility for managers.** Someone should be able to see, at a glance, whether leads are being picked up promptly, not just whether they were technically assigned.

## Getting the criteria right

The rule itself only works as well as the data it relies on. A few practical considerations:

- **Keep the criteria simple where possible.** A routing rule with too many conditions becomes hard to reason about and harder to debug when a lead goes to the wrong person.
- **Make sure the data needed for routing is actually reliable.** A rule based on company size, for example, is only as good as how that size gets captured in the first place.
- **Revisit the rule as the team changes.** Routing rules built around last year's team structure can quietly misroute leads after a reorg or a new hire, if nobody updates them.

## A practical setup process

1. **Map out how leads currently arrive**, from every source, website forms, phone, referrals, ads.
2. **Decide the routing logic per source**, since not every channel needs the same rule.
3. **Define the escalation and fallback behavior** before launch, not after the first missed lead.
4. **Test with real scenarios**, including edge cases like after-hours and rep unavailability.
5. **Review assignment and response time regularly**, not just at setup, since this is where problems tend to resurface quietly over time.

## Watching for routing that quietly stops working

Routing rules can break silently in ways that are easy to miss without a deliberate check:

- **A rep leaves or changes role, but the routing rule still assigns leads to them.** Without a process to update routing rules as the team changes, leads can sit with someone no longer handling that territory or product.
- **A new lead source gets added, but nobody configures routing for it.** It defaults to no assignment at all, or lands with whoever happens to own a catch-all queue, without anyone deciding that deliberately.
- **Volume grows in one territory faster than others**, leaving one rep overloaded while routing logic still treats the split as even.

A short quarterly check, comparing current routing rules against the current team and lead sources, catches most of this before it causes a real gap.

## Making sure the system does its job

## Related reading

- [CRM Data Hygiene: How to Stop Duplicate Leads Piling Up](/blog/crm-data-hygiene-duplicate-leads/)
- [CRM Reporting for Owners Who Don't Trust Their Sales Numbers](/blog/crm-reporting-owners-dont-trust-numbers/)
- [CRM or Custom-Built Lead Tracker: How to Choose](/blog/crm-vs-custom-lead-tracker/)
- [How to Record Sales Calls and Stay Within the Law](/blog/how-to-record-sales-calls-legally/)

A good routing setup does its work silently: leads land with the right person fast, and nobody has to think about it. The signs it is working are rarely obvious successes, they are the absence of missed leads nobody noticed. If your current setup leaves this to manual assignment or a loose convention, [talk to us](/contact/) about building routing rules that actually hold up, or see our [CRM integration service](/services/crm-integration-development/) for how we approach this.
