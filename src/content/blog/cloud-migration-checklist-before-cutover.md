---
title: "Cloud Migration Checklist: What to Check Before You Cut Over"
description: "A practical pre-cutover checklist covering the things small businesses most often forget to verify before fully switching their systems to the cloud."
pubDate: 2027-04-13
tags: [cloud migration, checklist, AWS]
related:
  href: /services/it-services/
  label: See our IT services
faq:
  - q: What's the biggest mistake businesses make right before cutting over?
    a: Treating the cutover as the finish line rather than a step that still needs verification. Many businesses stop testing once the new environment appears to be running and only discover missing pieces, such as a scheduled job or an email configuration, once something fails to happen on schedule.
  - q: Do we need a rollback plan even if testing went well?
    a: Yes. Good testing lowers the chance you will need to roll back, but it does not eliminate it. A clear, written rollback plan, agreed before cutover, is far easier to follow calmly than one improvised while something is already broken.
  - q: How long should we run the old and new systems in parallel before fully switching?
    a: Long enough to see your system go through a typical full cycle of its real usage, such as a complete billing period, a full week of expected traffic patterns, or whatever cycle matters most for your specific business.
  - q: Who should be involved in deciding when to cut over?
    a: Ideally, someone representing the technical side and someone who understands the actual business impact if something goes wrong, so the decision balances "it is technically ready" against "this is a safe time for the business."
  - q: What should happen immediately after cutover?
    a: Active monitoring for an agreed period, with someone specifically watching for anything unusual, rather than quietly assuming things are fine. Most serious post-migration problems appear within the first day or two of real usage.
draft: false
---

The riskiest moment in a cloud migration is not the weeks of planning beforehand. It is the moment you actually cut traffic and operations over to the new environment. A good pre-cutover checklist exists to catch the things that are easy to overlook under time pressure, after weeks of preparation have made everyone eager to finish. This guide covers what actually deserves checking before you flip the switch.

## Data: completeness and correctness

- **Confirm every data source has been migrated**, not just the obvious main database. Small businesses often have data scattered across spreadsheets, a secondary system, or files on a shared drive that get forgotten.
- **Spot-check data accuracy** after migration, comparing a sample of records in the old and new systems rather than assuming a migration tool copied everything correctly.
- **Confirm data that changes frequently** has a plan for a final, up-to-date sync right before cutover, so nothing entered during the migration window gets lost.

## Application behavior

- **Test every major workflow**, not only the ones that are easiest to check. The features used rarely are often the ones nobody remembers to verify until a customer hits them.
- **Check integrations with other systems**, such as payment processors, email services, or any third-party tool your business depends on, since connection details often change during a migration.
- **Confirm scheduled jobs and background tasks** are actually running in the new environment. These are commonly missed because nothing visibly breaks when they silently fail to run.

## Access and permissions

- **Verify staff accounts and permissions** carried over correctly, including anyone with administrative access.
- **Confirm service accounts**, meaning the credentials your applications use to talk to each other, are updated for the new environment and not still pointing at the old one.
- **Review who has access to the new environment itself**, since migration projects sometimes grant broad temporary access that should be tightened again before go-live.

## Performance under real conditions

- **Test under realistic load**, not just with a handful of test requests. A system that works fine for one person can behave very differently under your actual typical usage.
- **Check response times from the locations your actual users connect from**, since network paths can genuinely differ from the old setup.
- **Confirm auto-scaling or capacity limits**, if configured, actually trigger the way you expect under a realistic load pattern.

## Backups and recovery in the new environment

- **Confirm backups are actually running in the new environment**, not just carried over from documentation written for the old one.
- **Test a restore**, at least once, before fully relying on the new backup setup.
- **Confirm your disaster recovery plan has been updated** to reflect the new environment, since a plan written for the old setup may now be inaccurate in specific details.

## Communication and timing

- **Choose a cutover window with the lowest realistic impact**, considering your actual business hours and any known busy periods.
- **Tell staff and, where relevant, customers** what to expect, including any short window of reduced availability.
- **Agree on a rollback plan in advance**, written down, including exactly what conditions would trigger using it and who makes that call.

## Immediately after cutover

- **Monitor actively** for an agreed period rather than assuming things are fine because nothing has visibly broken yet.
- **Watch error rates and performance metrics** closely during the first day or two, since this is when most real problems actually surface.
- **Keep the old environment available** for an agreed period as a safety net, rather than decommissioning it the moment the new one appears to work.

## Documenting what you find

As you work through a checklist like this, write down what you actually checked and what you found, even briefly. This serves two purposes beyond the immediate migration. First, if something does go wrong after cutover, having a record of what was already verified narrows down where to look considerably faster than starting the investigation from scratch. Second, the next migration your business goes through, whether it is moving to a new service, a new region, or a new provider entirely, benefits enormously from a written record of what mattered last time, rather than everyone trying to remember it from memory months or years later.

## The underlying principle

Almost every item on this list exists because something looked fine in isolation but failed once it met real conditions: real data volume, real usage patterns, and real timing. A checklist does not replace good judgment, but it catches the specific things that time pressure tends to make people skip. Running through a list like this calmly, a few days before cutover rather than the night before, gives you room to actually fix what it finds.

## Related reading

- [What Cloud Migration to AWS Actually Means, and Whether You Need It Yet](/blog/aws-cloud-migration-do-you-need-it/)
- [Migrating From a Local Server to the Cloud: What Actually Changes](/blog/migrating-local-server-to-cloud/)
- [AWS Costs Explained: Why Bills Spike and How to Control Them](/blog/aws-costs-explained-why-bills-spike/)
- [AWS for Small Businesses: What You Actually Need vs What Gets Oversold](/blog/aws-for-small-business-what-you-actually-need/)

If you want a second pair of eyes on your migration plan before you cut over, [talk to our team](/services/it-services/).
