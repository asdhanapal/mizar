---
title: Why your agents' offline calls are invisible to your CRM
description: VoIP calls get flagged as spam, agents switch to personal phones, and your CRM loses sight of the conversation. Here is why it happens and how to fix it.
pubDate: 2026-09-20
tags: [call center, CRM, CORE]
related:
  href: /core/
  label: See how CORE records and syncs offline calls
faq:
  - q: How do I know if my team already has this problem?
    a: "Compare the number of calls logged in your CRM against what you know agents are actually making, for example from their own notes or a quick check of their phone's call history. A large, consistent gap between the two, especially one that grows during busy periods, is a strong sign calls are happening somewhere your CRM cannot see."
  - q: Why do customers reject calls from VoIP numbers specifically?
    a: Telecom networks and phone apps increasingly flag unfamiliar numbers that generate a high volume of outbound calls, which is a common pattern for VoIP dialers, as likely spam or scam calls. Customers see a warning label or the call simply does not ring through, and they never get the chance to decide for themselves whether to answer.
  - q: Can't I just tell agents to stop using their personal phones?
    a: You can tell them to, but it usually does not work, because agents are responding rationally to a system that does not get calls answered. Banning personal phones without fixing the underlying answer-rate problem tends to either push the workaround further underground or simply reduce how many calls get made at all, neither of which helps you.
  - q: Does an app like CORE need agents to do anything differently?
    a: No, which is the point. It runs in the background on the agent's existing phone, detects calls automatically, and syncs the recording and call details to the CRM without the agent having to remember to start anything, stop anything, or log anything by hand afterward.
  - q: What data actually needs to sync to the CRM for this to be useful?
    a: At minimum, the call's timestamp, duration and the contact it was linked to, so a manager can see that contact was reached without listening to anything. The recording itself matters most for coaching, quality review and resolving disputes about what was said, so both pieces, not just one, are what make the record actually useful later.
---

Many sales teams notice the same pattern: answer rates on VoIP dialers drop, so agents quietly switch to their personal mobile phones. The customer picks up and the deal moves forward — but the call never appears in the CRM.

## Why VoIP calls fail

Telecom networks increasingly flag unfamiliar VoIP numbers as likely spam. Customers reject the call, or it never rings. Agents respond rationally: they use the phone that works.

## The hidden cost

When calls happen outside the system, managers lose:

- **Recordings** to coach agents and review disputes
- **Call logs** with duration and outcome
- **Accountability** for follow-ups

## What good looks like

The fix is not to force agents back onto a dialer that does not work. It is to capture the calls where they already happen. An Android app such as [CORE](/core/) detects calls, records them, uploads the audio to cloud storage and syncs the metadata to the CRM automatically.

## How to tell if this is already happening to you

This problem is easy to miss because, from the outside, everything looks fine. Deals still close, customers still get helped, and the CRM shows activity. The gap only shows up when you compare what the CRM says against what you know is actually happening on the ground.

A few checks surface it quickly. Ask a sample of agents to walk you through their last full day of calls from memory or their own phone's call log, and compare that against what landed in the CRM for the same day. Look at whether answer rates on your official dialer have been quietly dropping over recent months, which is often the first sign agents have started finding another way to reach people. And check whether your busiest, highest-performing agents are, oddly, the ones with the thinnest call history in the CRM. High performers are usually the first to find a workaround that gets them answered.

## Why banning the workaround doesn't fix anything

The instinctive response is to tell agents to stop using personal phones and stick to the approved system. This rarely works, and it is worth understanding why before trying it. Agents are not switching to personal phones out of carelessness; they are switching because the approved system is getting fewer calls answered, and their income or performance depends on reaching people.

Remove the workaround without fixing the underlying answer-rate problem, and one of two things happens. Either agents quietly find a different workaround that is even harder to see, or they genuinely go back to the system that does not work, and your overall contact rate with customers drops. Neither outcome helps the business. The actual fix has to start from where the calls are already succeeding, not from where you wish they were happening.

## What a proper fix needs to cover

Capturing the calls is only the first piece. A fix that actually holds up also needs to handle the parts that are easy to overlook once the recording itself is solved: matching each call reliably to the right contact record even when the number is not saved, letting a manager review and act on a recording quickly rather than hunting for it, and keeping recordings secure given that they often contain exactly the kind of personal detail, names, addresses, order information, that makes them sensitive customer data.

It is also worth building in consent from the start rather than retrofitting it later. Recording laws differ by location, as noted below, and a tool that makes it easy to notify customers and keep a record of that notice saves a real headache if the practice is ever questioned.

## What this actually costs beyond coaching and disputes

It is easy to treat this as only a coaching and dispute-resolution problem, but it reaches further than that. Sales forecasting depends on knowing how much real contact activity is happening, and a CRM missing a meaningful share of actual calls will consistently understate activity, which makes a team look less productive than it is and makes forecasts built on that activity unreliable.

It also affects handovers. When a deal moves from one agent to another, or a manager steps in to help close something, they rely on the CRM to know what has already been said to the customer. If half the real conversations never made it into the record, whoever picks up the deal next is working with an incomplete picture, and customers notice immediately when they are asked something they already explained on a call that technically never happened as far as the system is concerned. None of this is visible in a single quarter's numbers. It shows up gradually, as a quiet, compounding gap between what the business believes is happening and what is actually happening on the ground.

## Related reading

- [Call Logging in CRM: Why Most Teams Never Set It Up Properly](/blog/call-logging-in-crm/)
- [How to Choose Business Software Without Getting Locked In](/blog/choose-business-software-without-lock-in/)
- [How to Clean Up a Messy Salesforce Org Before Re-Implementing](/blog/clean-up-messy-salesforce-org-before-reimplementing/)
- [How to Connect Your Website Forms to Any CRM Automatically](/blog/connect-website-forms-to-crm-automatically/)

Recording laws differ by country and state, so make sure your process obtains the consent required where you operate.
