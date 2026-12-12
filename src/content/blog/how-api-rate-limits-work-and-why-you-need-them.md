---
title: How API Rate Limits Work and Why Your SaaS Product Needs Them
description: "A plain-English explanation of API rate limits, why nearly every SaaS product needs them, and how to set sensible limits without frustrating real customers."
pubDate: 2027-02-10
tags: [SaaS, API, engineering]
related:
  href: /services/cloud-aws/
  label: See our cloud and AWS service
faq:
  - q: What is an API rate limit?
    a: It is a cap on how many requests a single customer, account or application can send to your system in a given period of time, such as one hundred requests per minute. Once the limit is hit, further requests are temporarily rejected or delayed until the period resets.
  - q: Why can't I just let customers send as many API requests as they want?
    a: Without limits, one customer's heavy or buggy usage, whether intentional or accidental, can slow down or crash the system for every other customer sharing the same infrastructure. Rate limits protect the overall reliability of the product, not just guard against abuse.
  - q: What happens when a customer hits a rate limit?
    a: Typically their request is rejected with a clear error explaining that the limit has been reached and when they can try again. A well-designed API also tells the customer, in the response itself, how close they are to the limit before they actually hit it.
  - q: Should every customer have the same rate limit?
    a: Not necessarily. Many SaaS products tie higher rate limits to higher-priced plans, which gives customers a clear, fair reason for the difference and a natural upgrade path if they need more capacity.
  - q: Do rate limits hurt the customer experience?
    a: Poorly communicated ones do. Clear limits, visible usage information, and sensible defaults that comfortably cover normal use rarely bother customers. Problems mostly arise when limits are too tight, undocumented, or fail with a confusing error message.
---

If your SaaS product offers an API, meaning a way for customers' own systems to talk directly to yours, you need rate limits, and you need them from early on, not as an afterthought once something breaks. Rate limits are not primarily about stopping bad actors. They are about protecting the reliability of your product for every customer sharing the same infrastructure.

## What a rate limit actually is

A rate limit caps how many requests a customer, account, or specific application can send to your system within a given time window, such as a hundred requests per minute, or ten thousand per day. Once that cap is reached, further requests are rejected, usually with a clear error, until the window resets and the customer can try again.

Most APIs communicate the limit and current usage directly in each response, so a well-built client application can see it is approaching the limit and slow down before actually hitting it, rather than discovering the problem only once requests start failing.

## Why rate limits are necessary, not just cautious

- **Protecting shared infrastructure.** In a multi-tenant SaaS system, many customers share the same servers and databases. One customer sending an unusually large number of requests, whether on purpose or because of a bug in their own code, can slow the system down for everyone else using it at the same time.
- **Guarding against mistakes, not just abuse.** Most rate limit violations are not malicious. A customer's own script with a bug in a loop, calling your API far more often than intended, is a common and entirely innocent cause, and limits contain the damage either way.
- **Making usage-based pricing enforceable.** If part of your pricing depends on usage, rate limits and quotas are the mechanism that actually makes that pricing real and measurable, rather than theoretical.
- **Predictable capacity planning.** Knowing the maximum rate any single customer can reasonably generate helps you plan server capacity sensibly, instead of trying to handle an unbounded and unpredictable load.

## Setting limits that do not frustrate real customers

- **Base limits on realistic usage, not guesswork.** Look at how customers are actually using the product today, or run a reasonable estimate based on the core workflow, rather than picking a number that feels safe without evidence behind it.
- **Give higher limits to higher-priced plans.** This turns a technical restriction into a clear part of your pricing structure, which customers generally accept far more easily than an unexplained restriction that feels arbitrary.
- **Communicate limits clearly, in documentation and in the API responses themselves.** A customer who understands their limit in advance, and can see how close they are to it, is far less likely to be frustrated than one who discovers it only through a failed request.
- **Fail with a clear, specific error.** "Rate limit exceeded, try again in 12 seconds" is far more useful, and far less frustrating, than a generic error that leaves a developer guessing what went wrong.
- **Consider a short grace allowance for brief spikes.** Many APIs allow brief bursts slightly above the steady-state limit, since real usage patterns are rarely perfectly smooth, and a touch of flexibility avoids penalising normal, bursty behaviour.

## Different kinds of limits for different purposes

- **Per-customer or per-account limits**, protecting other customers from one account's heavy or buggy usage.
- **Per-endpoint limits**, since some operations in your API are more expensive to run than others and may need tighter limits regardless of overall account usage.
- **Global limits**, protecting the whole system during unusually high overall traffic, separate from any single customer's individual limit.

Using more than one of these together, rather than relying on a single blunt limit, generally protects the system more effectively without being unnecessarily restrictive to any one well-behaved customer.

## What happens without rate limits

Without any limits in place, a single customer's unusual spike in usage, whether from genuine growth, a bug, or an automated process gone wrong, can degrade performance for every other customer on shared infrastructure at the same time. This is one of the more common, and more avoidable, causes of a SaaS product having a bad day, and it is entirely preventable with sensible limits put in place before they are urgently needed.

## A reasonable approach for most SaaS products

1. Set an initial, reasonably generous limit based on realistic estimated usage for your core workflow.
2. Tie higher limits to higher-priced plans, where usage naturally varies across your customer base.
3. Document the limits clearly and surface current usage in API responses.
4. Monitor real usage patterns once customers are live, and adjust limits based on actual data rather than the original guess.
5. Design clear, specific error responses so customers who hit a limit know exactly what happened and what to do next.

## Related reading

- [Building a SaaS Admin Panel: What It Needs From Day One](/blog/building-a-saas-admin-panel-from-day-one/)
- [Building a SaaS Product With a Small Team: What to Outsource First](/blog/building-saas-with-a-small-team-what-to-outsource/)
- [CRM API Integration: What It Actually Takes to Connect Two Systems](/blog/crm-api-integration-explained/)
- [CRM or Custom-Built Lead Tracker: How to Choose](/blog/crm-vs-custom-lead-tracker/)

If you are building an API into your SaaS product and want help thinking through sensible limits and the infrastructure behind them, [talk to us](/contact/) about what your product's usage patterns look like.
