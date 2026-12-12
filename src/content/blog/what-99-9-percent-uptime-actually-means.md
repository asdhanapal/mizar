---
title: "What \"99.9% Uptime\" Actually Means in Practice"
description: "What uptime percentages like 99.9% actually translate to in real downtime, how SLAs work, and what questions actually matter more than the headline number."
pubDate: 2027-04-11
tags: [uptime, SLA, cloud reliability]
related:
  href: /services/cloud-aws/
  label: See our Cloud & AWS service
faq:
  - q: "How much downtime does 99.9% uptime actually allow in a month?"
    a: "Roughly 43 minutes a month, since 99.9% of the minutes in an average month is about 43.2 minutes of allowed downtime. Moving to 99.99% drops that to roughly 4 minutes a month, which is why each extra nine is considerably harder and more expensive to achieve."
  - q: Does a provider's SLA guarantee our application will never go down?
    a: No. An SLA is a commitment with a defined remedy, usually a service credit, if the provider misses its target. It does not prevent outages from happening, and it typically covers only the provider's own infrastructure, not your application or your configuration of it.
  - q: Is higher uptime always worth paying extra for?
    a: Not always. The extra cost and complexity of chasing a higher uptime number only makes sense if downtime actually costs your business something significant. For a lot of small businesses, a solid, well-configured basic setup is worth more than a theoretical extra nine of uptime.
  - q: "What's actually more useful than the uptime percentage on its own?"
    a: Understanding what counts as downtime under the provider's definition, what exclusions apply, how fast they detect and respond to an outage, and what a credit under the SLA is actually worth to your business if it happens.
  - q: Can our own mistakes cause downtime even if AWS has perfect uptime?
    a: Yes, easily. A provider's uptime figure applies to their infrastructure, not to your application code, your configuration choices, or a deployment that introduces a bug. Most real-world outages for small businesses come from this side, not from the cloud provider's side.
draft: false
---

"99.9% uptime" sounds reassuring on a sales page, but most people have never actually worked out what that number means in minutes, or what it actually covers. This guide translates the percentage into real terms and explains what to pay attention to beyond the headline figure.

## Turning the percentage into actual time

Uptime percentages are usually measured against a full calendar period, most often a month. Doing the simple math on a few common figures is more useful than the percentage on its own:

- **99% uptime** allows roughly 7 hours and 18 minutes of downtime in an average month.
- **99.9% uptime** (often called "three nines") allows roughly 43 minutes of downtime in an average month.
- **99.95% uptime** allows roughly 22 minutes of downtime in an average month.
- **99.99% uptime** (often called "four nines") allows roughly 4 minutes of downtime in an average month.

Each additional nine cuts the allowed downtime by roughly a factor of ten, and each additional nine tends to be considerably harder and more expensive to actually achieve in practice, since it requires more redundancy, more automation and more careful engineering.

## What an SLA actually is, and isn't

A Service Level Agreement is a commitment from a provider that, if their service falls below a stated uptime target over a given period, you are entitled to a defined remedy, most commonly a service credit applied to a future bill. An SLA is not a guarantee that an outage will never happen. It is closer to a promise of compensation if their own target is missed, and that compensation is usually modest relative to any real business impact an outage might have caused you.

It is also worth reading what an SLA actually covers. Most cloud provider SLAs apply to their own infrastructure and specific named services, not to your application running on top of it, and not to outages caused by your own configuration or code.

## Why the percentage alone isn't the full picture

A few things matter more in practice than the headline number:

- **What counts as downtime.** Some definitions only count a service as down if it is completely unreachable, which can exclude periods of severe slowness that feel just as bad to your users.
- **Exclusions.** Scheduled maintenance, and sometimes issues attributed to factors outside the provider's direct control, are commonly excluded from the uptime calculation entirely.
- **Detection and response time.** How quickly a provider notices and responds to a problem often matters more to your actual experience than the target percentage itself.
- **What the credit is actually worth.** A service credit against your bill rarely comes close to covering the real cost of lost business during an outage, which is worth keeping in perspective when uptime numbers are used to sell a premium tier.

## Where downtime actually comes from

A cloud provider's uptime figure applies specifically to their infrastructure. In practice, a large share of the downtime small businesses actually experience comes from their own side: a bad deployment, a misconfiguration, running out of a resource like disk space, or an application bug. A provider achieving their uptime target perfectly does not protect you from any of these, which is why your own monitoring, deployment practices and testing matter as much as the provider's published number.

## Is chasing a higher number worth it

Higher uptime targets generally require more redundant infrastructure, more careful architecture, and more ongoing operational discipline, all of which cost more. Whether that cost is worth paying depends entirely on what downtime actually costs your specific business. A business that loses real revenue or trust during every outage has a strong case for investing in higher reliability. A business running an internal tool where an occasional short interruption is a minor annoyance has a much weaker case for paying extra for a marginally higher number.

## Why your own number might differ from the provider's

It is worth separating the uptime of the underlying cloud platform from the uptime of your actual application running on it, because the two are not the same measurement. AWS might hit its published target for the underlying service perfectly across a given month, while your specific application still experienced downtime because of a deployment that went wrong, a configuration error, or a dependency on a third-party service that itself had a problem. If you want to know your own real uptime, the only reliable way is to measure it directly, typically with an external monitoring tool checking your actual application from outside your infrastructure, rather than assuming your experience matches the provider's published figure simply because you are using their platform.

## What to actually ask

Rather than comparing uptime percentages between providers or plans in isolation, it is more useful to ask what counts as downtime, what is excluded, how incidents are communicated, and what actually happens, practically, if the target is missed. Those answers tell you far more about real-world reliability than the number on its own.

If you want help assessing what level of reliability your specific application actually needs, and designing a setup that matches it without overspending, [talk to our cloud team](/services/cloud-aws/).
