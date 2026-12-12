---
title: "In-App Purchases and Subscriptions: The Basics for a First Android App"
description: "What you actually need to know about Google Play Billing before adding in-app purchases or subscriptions to your first Android app."
pubDate: 2027-03-27
tags: [in-app purchases, subscriptions, android app]
related:
  href: /services/android-app-development/
  label: See our Android app development service
faq:
  - q: Can we just use our own payment system instead of Google Play Billing?
    a: For digital goods and services consumed inside the app, such as unlocking features or subscribing to content, Google generally requires you to use Google Play Billing, and bypassing it with an external payment link for that kind of purchase can get an app rejected or removed. Physical goods and services, like a product delivered to your door, are a different case and are generally not required to go through Play Billing.
  - q: Does Google take a cut of every purchase?
    a: Yes, Google Play charges a service fee on purchases made through Play Billing. The exact rate depends on the type of purchase and your total revenue, and most developers qualify for a lower rate rather than the highest one, since the higher rate only applies once revenue passes a meaningful yearly threshold. Check the current Play Console documentation for the exact figures, since Google has adjusted this structure over time.
  - q: What's the real difference between a one-time purchase and a subscription, from a build perspective?
    a: A one-time purchase is simpler to implement and simpler for users to understand, pay once, unlock something permanently. A subscription needs ongoing logic for renewal, cancellation, grace periods if a payment fails, and restoring access correctly if someone reinstalls the app or switches devices.
  - q: How do we test purchases before launching for real?
    a: Google Play Console supports license testing and internal testing tracks specifically for this, letting designated test accounts make purchases that do not charge real money. Test this thoroughly before launch, since purchase and subscription bugs are expensive and embarrassing to discover from real customers.
  - q: What happens if a user reinstalls the app or gets a new phone?
    a: A properly built app should be able to restore previous purchases automatically, tied to the user's Google account rather than to the specific device or install. Users rightly expect this, and failing to handle it well is one of the most common sources of support complaints around paid apps.
draft: false
---

Adding payments to an Android app sounds like a business decision, and it is, but it is also a specific technical and policy area with real rules that are easy to get wrong on a first attempt. Here is what actually matters before you build this into a first app.

## Google Play Billing is usually required, not optional

For digital goods and services that are unlocked or consumed inside the app itself, extra features, subscriptions to digital content, virtual items, Google generally requires purchases to go through Google Play Billing rather than an external payment link or your own payment processor. Trying to route around this for that category of purchase is a common reason apps get rejected or removed from the Play Store. Physical goods and real-world services, something delivered to a customer's door or performed outside the app, are treated differently and are generally not required to go through Play Billing in the same way.

Before building any payment flow, be clear about which category your purchases actually fall into, since this decides which rules apply from the start.

## One-time purchases vs subscriptions

A one-time, or "consumable" or "non-consumable," purchase is the simpler of the two. The user pays once, and either unlocks something permanently or receives something that gets used up and can be purchased again. The logic needed to support this is comparatively straightforward.

A subscription is a bigger piece of ongoing engineering, not just a different button. It needs to handle:

- **Renewal**, charging the user again automatically at the end of each billing period.
- **Cancellation**, letting the user stop future renewals while usually keeping access until the current period ends.
- **Failed payments and grace periods**, deciding what happens if a renewal payment does not go through immediately.
- **Restoring access correctly**, making sure a user who reinstalls the app or switches to a new phone gets their active subscription recognized automatically, tied to their account rather than to a specific device.

Underestimating this last point in particular is one of the most common sources of angry support messages, a paying customer who suddenly appears to have lost something they are still actually entitled to.

## Google's cut, and why it is structured the way it is

Google Play charges a service fee on purchases made through Play Billing, taken as a percentage of the transaction. The exact rate structure depends on the type of purchase and how much revenue a developer earns through the platform in a year, and Google has adjusted the specifics of this structure over time. Most developers end up at a lower rate rather than the highest one, since the higher rate generally only applies once revenue crosses a meaningful yearly threshold. Because Google updates these figures periodically, check the current Play Console billing documentation for the exact numbers that apply at the time you are planning pricing, rather than relying on a number from an old source.

## Testing before anything is real

Google Play Console provides license testing and dedicated internal testing tracks specifically so you can simulate real purchases, including subscriptions and their renewal and cancellation flows, without charging real money to real cards. Use this properly before launch. Purchase-related bugs are some of the most damaging kind to discover from an actual paying customer rather than from your own testing, both for the support burden and for the trust damage of getting someone's money wrong.

## Pricing decisions worth making deliberately

- **Does a one-time purchase or a subscription actually match how the value is delivered?** A tool used continuously over time often fits a subscription naturally. A single unlock, a feature or a piece of content, usually fits a one-time purchase better and is simpler for users to understand and trust.
- **Is a free trial or introductory price worth offering?** Play Billing supports both, and they can meaningfully affect how many people actually convert to a paid subscription, but they also add more states your app's logic needs to handle correctly.
- **What happens to someone who never pays?** Decide deliberately how much of the app remains useful without payment, rather than leaving the free experience thin by accident and wondering later why nobody converts.

## Keeping the legal and tax side in mind

Selling digital goods or subscriptions through an app can carry its own tax and compliance obligations depending on where your business and your customers are, separate from Google's own billing rules. This is worth a conversation with your accountant or a relevant advisor early, rather than discovering a requirement after pricing and billing logic are already built around an assumption that turns out to be wrong. It is a small amount of extra homework up front that avoids a far more painful correction later.

## Getting this right the first time

Billing logic is one of the areas where getting it wrong is expensive to fix after real customers are already depending on it. Scope the purchase and subscription logic properly before building, test it thoroughly on Google's test tracks, and be deliberate about how pricing matches the way your app actually delivers value.

## Related reading

- [Android App Maintenance: What Breaks After Google Play Policy Updates](/blog/android-app-maintenance-google-play-policy-updates/)
- [App Permissions: What to Actually Ask For, and Why Users Refuse the Rest](/blog/android-app-permissions-what-to-ask-for/)
- [Android App, Website or Web App: What Should You Build First?](/blog/android-app-vs-website-vs-web-app-what-to-build-first/)
- [App Analytics: What to Actually Track in Your First Version](/blog/app-analytics-what-to-track-in-version-one/)

If you are planning in-app purchases or subscriptions for an Android app, [talk to us](/contact/) about getting the billing logic right from the start.
