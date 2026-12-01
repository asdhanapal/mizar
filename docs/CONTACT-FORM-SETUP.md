# Contact form: email setup

When someone submits the form on `/contact/`, the site sends their message by email to
**hariprasad@skandava.com** through [Resend](https://resend.com). The visitor's address is set as
"reply-to", so pressing Reply in your mailbox answers them directly.

The code is finished and tested against a stubbed Resend. **It has not sent a real email yet**,
because that needs your Resend account and API key.

## What you need to do (about 15 minutes)

1. **Create a Resend account** and add the domain `skandava.com` (Domains → Add Domain).
   Resend shows a few DNS records (SPF and DKIM). Add them where skandava.com's DNS is managed,
   then click Verify.
2. **Create an API key** (API Keys → Create). It starts with `re_`.
3. **Add three settings** to your host (see below):

   | Name | Value |
   |---|---|
   | `RESEND_API_KEY` | the `re_…` key |
   | `CONTACT_TO` | `hariprasad@skandava.com` |
   | `CONTACT_FROM` | `Skandava Website <website@skandava.com>` (any address on the verified domain) |

4. **Deploy** and submit the form once to confirm the email arrives.

### Where to add the settings

| Host | Where |
|---|---|
| Cloudflare Pages | Project → Settings → Variables and Secrets (add the key as a secret) |
| Vercel | Project → Settings → Environment Variables |
| Netlify | Site configuration → Environment variables |

Only the function for the host you deploy to runs; the other two are ignored. You can delete the unused folders:
`functions/` (Cloudflare), `api/` (Vercel), `netlify/` (Netlify).

## Testing on your own computer

1. Copy `.env.example` to `.env` and fill in the three values.
2. Run `npm run dev`, open `/contact/` and submit the form.

Until the domain is verified, Resend only lets you send from `onboarding@resend.dev`, and only to the
email address you signed up to Resend with. For a first test, set `CONTACT_TO` to that address and leave `CONTACT_FROM` empty.

## What protects the form

- A hidden field that real visitors never fill; bots that do are silently ignored.
- Submissions in under 2.5 seconds are ignored.
- Server-side checks on name, email and message; the message is HTML-escaped in the email.
- Line breaks are stripped from the subject to prevent header injection.
- The API key never reaches the browser.

If you start receiving spam anyway, add Cloudflare Turnstile (free) in front of the form.

## If something goes wrong

| What the visitor sees | Cause |
|---|---|
| "Email is not configured yet." | `RESEND_API_KEY` is missing on the host |
| "We could not send your message right now." | Resend rejected it. Usually the sender domain is not verified yet, or the key is wrong. Check the function logs on your host |
| "We could not send your message." + your email address | The function could not be reached (for example the site is on a host with no function). The visitor is told to email you directly |

## Files

- `src/server/contact.ts`: the shared handler (validation, spam checks, calls Resend)
- `functions/api/contact.ts`, `api/contact.ts`, `netlify/functions/contact.ts`: one thin wrapper per host
- `src/pages/contact.astro`: the form and its sending / success / error states
- `astro.config.mjs`: a dev-only route so the form works locally
- `.env.example`: the settings to copy

---

## Vercel: the function is generated (20 Sep 2026)

`api/contact.ts` is **generated** from `src/server/contact.ts`. Do not edit it by hand.
After changing the form logic, run `npm run sync:api`. `npm run seo:check` fails if the two are out of step.

Why: the project is `"type": "module"`, and a plain `import ... from '../src/server/contact'` cannot be resolved by Vercel,
so the function crashed on every request (`FUNCTION_INVOCATION_FAILED`) until it was made self-contained.

Set these in Vercel > Project > Settings > Environment Variables (Production), **then** redeploy:
`RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`. Until `RESEND_API_KEY` is set the form answers "Email is not configured yet."

---

## Sending through your own mailbox (SMTP), 20 Sep 2026

**Why:** DNS for skandava.com has SPF `v=spf1 include:secureserver.net -all` and DMARC `p=reject`. Mail sent as
`@skandava.com` from any server other than GoDaddy's (including Resend, unless its DKIM/SPF records are added) is rejected
by receiving mail servers. Sending through your own GoDaddy mailbox passes both checks.

**Set in Vercel (Production), then redeploy:** `SMTP_HOST=smtpout.secureserver.net`, `SMTP_PORT=465`,
`SMTP_USER=<the mailbox>`, `SMTP_PASS=<that mailbox's password>`, `CONTACT_TO`. If SMTP is set it is used; otherwise
`RESEND_API_KEY` is used. If neither is set the form answers "Email is not configured yet."

**Tested:** the SMTP path was tested against a fake local mail server (sender, reply-to, subject, body, error handling).
It was **not** tested against GoDaddy's real server. Send one real test message after deploying. If it fails, check the
server name in your GoDaddy mailbox settings and that SMTP sending is enabled for the mailbox.

Do not paste the password anywhere except Vercel's environment variables.
