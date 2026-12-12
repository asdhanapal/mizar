---
title: "Push Notifications: How They Actually Work and When to Use Them"
description: "A plain explanation of how Android push notifications work behind the scenes, and when they actually help versus when they just annoy people."
pubDate: 2027-03-10
tags: [push notifications, android app, user engagement]
related:
  href: /services/android-app-development/
  label: See our Android app development service
faq:
  - q: Do push notifications need the user's permission?
    a: Yes. On Android 13 and newer, an app must explicitly ask the user for notification permission, and the user can refuse. On older Android versions notifications were allowed by default, but a user can always turn them off later in the phone's settings.
  - q: Can a notification work if the app is closed?
    a: Yes, that is the whole point of push notifications. The phone's operating system receives and shows the notification on the app's behalf, so the app does not need to be running for it to arrive.
  - q: What's the difference between a push notification and an in-app message?
    a: A push notification can reach the user even when the app is closed, shown on the lock screen or notification shade. An in-app message only appears while the person is actually using the app, so it cannot interrupt someone who has not opened it.
  - q: Why do my notifications sometimes arrive late?
    a: Android limits background activity to save battery, and some manufacturers apply extra restrictions on top of that. A notification sent through a proper push service like Firebase Cloud Messaging usually arrives quickly, but delivery speed can vary by device, battery settings, and network conditions.
  - q: How many notifications is too many?
    a: There is no fixed number, but the honest test is whether each one is something the user would miss if it did not arrive. If a notification exists mainly to remind someone the app exists, it is doing more harm than good.
draft: false
---

Push notifications feel simple from the user's side, a message appears on the lock screen, but there is a real system behind them, and a real decision to make about when they actually help rather than just annoy people. Here is how they work, and when they earn their place in an app.

## How a push notification actually gets to a phone

A notification does not travel directly from your app's server to the user's phone. It goes through a push notification service, almost always Firebase Cloud Messaging on Android, which Google operates and keeps connected to devices in the background.

The basic flow looks like this:

- **The app registers.** When someone installs the app and grants permission, the device gets a unique token and reports it back to the app's server.
- **Your server sends a message.** When something happens that deserves a notification, your server sends the message and the target device's token to Firebase Cloud Messaging.
- **Firebase delivers it.** Google's own infrastructure, which maintains a persistent connection to Android devices, pushes the message down to the right phone.
- **The phone displays it.** Android shows the notification according to the channel and settings configured, even if the app itself is not running.

This is why a notification can arrive while the app is fully closed. The delivery is handled by the operating system and Google's service, not by the app itself staying active in the background.

## Notification permission on modern Android

Since Android 13, apps must explicitly request permission before they can show notifications at all, and the user can say no. This changed the default from "notifications allowed unless you turn them off" to "notifications blocked unless you ask and the user agrees." It is a meaningful shift for any app relying on notifications, because a poorly timed or vague permission request is now a real point where users can simply decline and never see one.

## Notification channels

Android lets an app define separate notification channels, for example order updates, account alerts, and promotions, each with its own settings. A user can mute the promotional channel while keeping order updates on, rather than switching notifications off entirely because one category annoyed them. Setting these up properly, rather than dumping everything into one generic channel, gives users real control and makes them far less likely to turn notifications off altogether.

## When a notification actually helps

- **Something happened that the user is waiting on.** An order shipped, a booking was confirmed, a document needs a signature. These are notifications people are glad to get.
- **Something needs action soon.** A payment is about to fail, an appointment is in an hour. Time-sensitive and relevant together is the strongest case for a notification.
- **It replaces a worse alternative.** If the alternative is the user having to check manually or call someone to find out, a notification is doing real work.

## When a notification just annoys people

- **It exists to bring someone back to the app.** "We miss you" style messages rarely work and train users to ignore or mute your notifications entirely.
- **It is sent at a volume driven by a marketing calendar rather than a real event.** Frequency decided by what you want to say, rather than by what the user actually needs to know, tends to backfire.
- **It repeats information the user already has.** Reminding someone about something they already saw or acted on just adds noise.

## Timing and frequency matter as much as content

Even a genuinely useful notification can backfire if it arrives at the wrong moment or too often. A delivery update at a reasonable hour is welcome. The same notification at an odd time of night reads as careless, even though the content was exactly the same. Similarly, a single well-timed notification about something real tends to be remembered positively, while several notifications in a short window, even if each one is individually justified, starts to feel like pressure rather than helpfulness. Decide not just whether something deserves a notification, but when it should actually be sent, and keep a reasonable gap between separate notifications where possible, rather than batching several real events into a burst that lands on the user all at once.

## A good rule for your first version

Start with the smallest set of transactional notifications, the ones tied to something the user is actually waiting for, and nothing else. Add anything closer to marketing only after you have real usage data and a clear reason, since it is far easier to add more notifications later than to win back users who muted or uninstalled over notifications that felt like noise from day one.

## Related reading

- [Android App Maintenance: What Breaks After Google Play Policy Updates](/blog/android-app-maintenance-google-play-policy-updates/)
- [App Permissions: What to Actually Ask For, and Why Users Refuse the Rest](/blog/android-app-permissions-what-to-ask-for/)
- [Android App, Website or Web App: What Should You Build First?](/blog/android-app-vs-website-vs-web-app-what-to-build-first/)
- [App Analytics: What to Actually Track in Your First Version](/blog/app-analytics-what-to-track-in-version-one/)

If you are building notifications into an Android app and want to get the permission flow and the channel setup right from the start, [talk to us](/contact/) about the build.
