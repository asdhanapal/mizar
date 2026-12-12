---
title: "Web Developer Won't Give You Access? How to Get Control Back"
description: "Your developer has gone quiet or refuses to hand over logins. Here is what to check first, what to ask for in writing, and how to avoid it next time."
pubDate: 2026-09-20
tags: [website, ownership, hosting]
related:
  href: /services/web-development/
  label: See our web development service
faq:
  - q: Can a developer legally refuse to hand over my website?
    a: "It depends on what your contract says and whether you have paid in full. If payment is genuinely outstanding, many developers are within their rights to withhold access until it is settled. If you have paid and there is no dispute, withholding access without a reason is a strong warning sign, and you should ask in writing and keep a record of the request."
  - q: Who owns a domain name if my developer registered it for me?
    a: Whoever's details are on the registration, called the WHOIS record, is treated as the owner by the registrar, regardless of who paid for it. If your developer registered the domain using their own name and email, it is theirs on paper even though you funded it, which is why checking the WHOIS record early matters.
  - q: How long should I wait before escalating if a developer goes quiet?
    a: A reasonable first step is one written request with a clear, short deadline, such as seven days. If there is no response or a flat refusal after that, it is reasonable to move to recovering what you can directly from registrars and hosting providers, and to get a second opinion from another developer.
  - q: Will I lose my Google rankings if I have to rebuild my site?
    a: Not if you keep the same domain name and recreate the same pages at the same addresses. Search engines track a domain's history, so switching only the files behind it, while keeping the domain and URLs, preserves most of what you have built up. Losing the domain itself is far more damaging than losing the original code.
  - q: Should I pay an outstanding invoice to get access back?
    a: If the amount is genuinely owed and not disputed, paying it is often the fastest way to resolve the situation, and you should get written confirmation that payment settles the matter and access will follow immediately. If the amount is disputed, get advice before paying, since paying can sometimes be read as accepting the amount was fair.
  - q: What is the difference between owning code and licensing it?
    a: Owning the code means it is yours outright and you can do anything with it, including hand it to a different developer. Licensing it means the developer keeps ownership and only grants you permission to use it, often with conditions. Contracts that are silent on this point leave the question open to dispute, which is why it should be settled in writing before a project starts.
---

You paid for a website, and now the person who built it has stopped replying, or will not give you the logins. This is more common than it should be, and it is stressful because your business depends on the site. Here is a calm way to work through it.

This is general guidance, not legal advice. If a large amount of money or a signed contract is involved, speak to a lawyer.

## Step 1: Work out what you actually have

A website is not one thing. It is several separate pieces, and each may be owned by a different person. Find out who holds each one.

- **The domain name** (yourbusiness.com). It is registered with a company called a registrar. You can look up the registered owner with a public "WHOIS" or domain lookup tool. If your developer's name or email is listed as the owner, the domain is theirs on paper, even if you paid for it.
- **The hosting.** This is the server where the site lives. Check who receives the hosting invoice and whose email is on the account.
- **The website itself.** The files, the database and the admin login. On many sites this is a WordPress admin page, but it could be custom code stored in a code repository.
- **Other accounts.** Google Analytics, Google Search Console, your Google Business Profile, business email, and any payment gateway or WhatsApp account connected to the site.

Write this down as a simple list with a column for "who holds it" and "do I have a login".

## Step 2: Ask in writing, once, clearly

Phone calls are easy to ignore and impossible to prove. Send one email that says:

1. Which items you are asking for (use your list from step 1).
2. That you are asking for the logins and a full backup of the site and database.
3. A reasonable date to reply by, for example seven days.
4. That you are happy to pay any genuinely outstanding invoice that is agreed in writing.

Keep the email polite and factual. Keep copies of every message, invoice and payment receipt. If it ever becomes a dispute, this record matters.

## Step 3: Go to the source where you can

Some pieces you can recover without your developer.

- **Domain.** If you are the registered owner, you can reset the account password through the registrar. If your developer is the owner, ask for a transfer to an account in your name. The registrar can explain its process, and it usually needs an authorisation code from the current owner.
- **Hosting.** If you pay the hosting company directly, contact their support with proof of payment and ask for access to be given to you.
- **Google accounts.** Analytics and Search Console let the owner add new users. If your developer is the only owner, you will need them, or Google's own recovery process, to change that.

## Step 4: Check your contract and invoices

Look for words about who owns the finished work. Some agreements say the client owns everything once paid in full. Others say the developer keeps ownership of the code and grants a licence. If nothing was written down, ownership can be unclear, which is one more reason to get advice before the situation escalates.

## Step 5: If nothing works

You still have options.

- **Keep the domain and rebuild.** If you control the domain, you can build a new site and point the domain at it. You lose the old files, but you keep your address, your search history and your email.
- **Get a second opinion.** A different developer can often tell you quickly what exists, what can be recovered and what is cheaper to rebuild.
- **Take advice on a formal notice.** A lawyer can send a letter that changes how seriously the request is taken.

## How to make sure this never happens again

Before you start any website project, agree these in writing:

- The domain is registered in **your** name, with your email as the owner.
- The hosting account is in **your** name, and your developer is added as a user.
- The code lives in a repository **you** own, and the developer is a member.
- At the end of the project you receive the logins, a full backup and short handover notes.
- Ownership of the finished work passes to you when you have paid.

## When withholding access is actually fair

Not every refusal is a hostage situation. Before you treat this as a dispute, be honest with yourself about whether an invoice is genuinely outstanding, whether the scope changed without a written agreement on extra cost, or whether the project was paused by you and never formally closed out.

A developer who says "I'll hand everything over once the final invoice is paid" is behaving reasonably, even if it is inconvenient. A developer who refuses to say what is owed, refuses to put a figure in writing, or keeps moving the goalposts after you offer to pay, is not. The test is simple: can they tell you, in writing, exactly what is owed and what you get once it is paid? If yes, this is a payment problem, not an access problem, and it is usually solved quickly. If no, you are dealing with something else.

## What a proper handover should actually contain

"Handover" gets used loosely, and a vague promise to "send everything over" often turns into a single login emailed weeks later with nothing else. A handover that actually lets a new developer take over without starting from scratch includes:

- **Admin-level logins** to the website itself, not a limited editor account.
- **A full backup** of the files and the database, dated and confirmed to open correctly, not just a promise that one exists.
- **The domain registrar login**, or a completed transfer, not just DNS access.
- **Access to every connected account**: analytics, search console, email, payment gateway, WhatsApp or SMS senders, and any third-party services the site relies on.
- **Short written notes** on anything non-obvious: custom code, scheduled jobs, API keys and where they are used, and any quirks a new developer would otherwise have to reverse-engineer.

Ask for this list explicitly rather than accepting "we'll send the access." A specific list is much harder to quietly shrink than a general promise.

## How disputes like this usually end

Most of these situations resolve in one of three ways, and it is worth knowing them before you spend weeks hoping for a fourth. Either the developer responds once a clear written request with a deadline lands in their inbox, because most people would rather avoid a dispute than cause one. Or an outstanding payment gets settled and access follows, once both sides agree on a number in writing. Or the relationship is unrecoverable, and you rebuild on the domain you still control, treating the old code as a loss rather than something worth fighting over for months.

Deciding early which of these you are actually dealing with saves a lot of wasted time. A single clear email, sent once your list from step 1 is complete, usually tells you which situation you are in within a week.

## Related reading

- [What Cloud Migration to AWS Actually Means, and Whether You Need It Yet](/blog/aws-cloud-migration-do-you-need-it/)
- [How to Connect Your Website Forms to Any CRM Automatically](/blog/connect-website-forms-to-crm-automatically/)
- [Data Residency Basics for International Clients Hiring Offshore Teams](/blog/data-residency-basics-offshore-teams/)
- [How to Tell If Your Website Developer Did a Good Job](/blog/did-your-website-developer-do-a-good-job/)

A good developer will say yes to all of these without any argument. If someone resists, that tells you something before you have spent a rupee.
