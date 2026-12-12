---
title: "Salesforce Data Migration Checklist Before You Cut Over"
description: "A practical checklist to work through before cutting over to Salesforce, covering data quality, mapping, testing and rollback planning."
pubDate: 2026-12-29
tags: [Salesforce, data migration, checklist, implementation]
related:
  href: /services/salesforce-implementation/
  label: See our Salesforce implementation service
faq:
  - q: How long before go-live should we start data migration planning?
    a: Start planning well before your intended go-live date, ideally while the Salesforce build itself is still in progress, not after. Data mapping and cleanup decisions often affect how objects and fields should be configured, so leaving migration planning until the end can mean rework on the build itself.
  - q: Should we migrate historical closed deals and old records?
    a: It depends on whether that history is actually useful to your team going forward, such as for customer history or long-term reporting, versus simply carried over out of habit. Migrating only what has genuine ongoing value keeps your new org cleaner, with old records archived separately if you want to retain them for reference.
  - q: What is a rollback plan and do we really need one?
    a: A rollback plan is your decided response if the migration or cutover goes wrong, such as reverting to your previous system temporarily while issues are fixed. Yes, you need one, even if you never use it, because discovering you have no way back during an actual problem is a bad moment to figure it out.
  - q: Can we migrate data in phases instead of all at once?
    a: Yes, and for complex migrations this is often safer than a single big cutover. Migrating by object, by team, or by data type in stages lets you catch and fix problems on a smaller scale before they affect your whole dataset.
  - q: Who should validate the migrated data before go-live?
    a: Both your technical team and the actual business users who know the data best. A developer can confirm records moved correctly in a technical sense, but a salesperson or support agent is often better placed to spot a record that looks technically fine but is actually wrong.
draft: false
---

Data migration is where a surprising number of otherwise well-planned Salesforce projects run into real trouble, not because migration is technically exotic, but because it is easy to underestimate how many small decisions and checks it actually requires. This is a practical checklist to work through before you cut over to a new or rebuilt Salesforce org.

## Before migration: get the data itself in order

- **Audit your source data.** Know what you are actually migrating from, whether it is a spreadsheet, another CRM, or an older Salesforce org, including rough record counts and known quality issues.
- **Identify and resolve duplicates** in the source data before migration, not after. Migrating duplicates into a clean new system just gives the same problem a fresh home.
- **Standardize inconsistent values.** Fix inconsistent entries for things like status, stage names or categories before they are mapped into your new, cleaner picklists.
- **Decide what not to migrate.** Not every old record needs to move. Make a deliberate decision about what gets archived separately versus brought into the live system.

## Mapping: connect old fields to new ones deliberately

- **Map every source field to a destination field explicitly**, including a decision for fields that do not have an obvious destination, rather than leaving gaps to be discovered during the migration itself.
- **Document transformation rules.** If a field's format or values need to change during migration (combining two fields, reformatting a date, translating old status values to new ones), write the rule down clearly before building it.
- **Flag fields with no destination.** If a source field is being dropped, confirm deliberately that nothing important is being lost, rather than it falling through the cracks silently.

## Testing: migrate a sample before migrating everything

- **Run a test migration with a representative sample** of your real data, not just a handful of clean, easy records.
- **Check record counts match expectations** after the test migration, and investigate any unexplained gap.
- **Spot-check individual records against the source**, particularly ones you know are complex or unusual, to confirm the mapping handled them correctly.
- **Test related data, not just standalone records.** Confirm that relationships between records, such as contacts linked to the right account, or activities linked to the right opportunity, survived the migration correctly.
- **Have actual business users review sample results**, since they often catch data problems a technical reviewer would miss.

## Final preparation: lock down timing and responsibilities

- **Set a clear cutover window**, ideally outside your business's busiest hours, and communicate it to everyone affected well in advance.
- **Freeze changes to source data shortly before migration**, so you are not migrating data that is already out of date by the time the process finishes.
- **Assign clear responsibility** for each step of the migration, including who validates the result and who has authority to approve go-live or delay it.
- **Prepare a rollback plan.** Know exactly what happens if something goes wrong during or shortly after cutover, including how you would temporarily fall back to your previous system if necessary.

## Immediately after cutover: validate before declaring success

- **Compare final record counts** between source and destination systems.
- **Have business users check their own data** specifically, since they will notice problems in records they personally work with faster than a general technical review would.
- **Watch for issues that only show up under real use**, such as a report behaving unexpectedly or an automation triggering incorrectly on migrated data, which may not surface in testing with a smaller sample.
- **Keep the old source system accessible but read-only** for a defined period after cutover, in case you need to verify something against it.

## Communicating the plan to the people affected

A data migration checklist is easy to treat as a purely technical document, but the human side of communication matters just as much to a smooth cutover. Tell your team clearly, well in advance, what will happen, when, and what they should expect to be different afterward, including any brief downtime or read-only period during the migration itself. Give them a clear channel to report anything that looks wrong once they are back in the system, and make sure that channel is actually monitored closely in the days immediately following cutover, since this is when most real issues surface. A technically flawless migration can still feel chaotic to your team if nobody told them what was happening or how to raise a concern, so treat communication as part of the checklist, not a separate afterthought.

## Why this level of care is worth it

A rushed data migration tends to produce problems that surface weeks later, often discovered by a frustrated user rather than caught in testing, by which point they are more expensive and more disruptive to fix. Working through a deliberate checklist before cutover costs real time upfront, but it is reliably cheaper than fixing a bad migration after your team has already built new habits and reports on top of flawed data.

## Related reading

- [How to Choose a Salesforce Implementation Partner](/blog/how-to-choose-a-salesforce-implementation-partner/)
- [Common Salesforce Rollout Mistakes That Kill Team Adoption](/blog/salesforce-rollout-mistakes-that-kill-adoption/)
- [How to Clean Up a Messy Salesforce Org Before Re-Implementing](/blog/clean-up-messy-salesforce-org-before-reimplementing/)
- [Cloud Migration Checklist: What to Check Before You Cut Over](/blog/cloud-migration-checklist-before-cutover/)

If you are planning a data migration into Salesforce and want a second set of eyes on your plan before you cut over, [talk to us](/contact/).
