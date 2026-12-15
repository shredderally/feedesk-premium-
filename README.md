# FeeDesk v3

Mobile-first school fee manager for small private schools in Ghana. Static PWA: HTML, CSS, vanilla JS. No build step.

## What works with no internet (local mode)
Pupils, five fee categories (Tuition, PTA, Feeding, Transport, Books, each can be N/A per pupil), payments, void and correction with history, balances, reports, PIN lock, backup/restore, CSV, WhatsApp and SMS reminders (staff press send), offline loading after the first visit.

## What needs internet
Opening WhatsApp, cloud records (Supabase), subscription payment (Paystack), first install.

## Honest limits
- The PIN is an app lock, not encryption. Local records are plain browser storage.
- Without cloud mode, records belong to one browser on one device. Phones do not sync.
- SMS opens the phone's SMS app. A computer cannot send SMS, so it copies the number and message.
- Cloud mode and Paystack were written to Supabase and Paystack documentation but NOT tested against live accounts. Test with Paystack test keys first.
- Cloud sessions expire after about an hour. Sign in again if saving fails. A failed save keeps your phone copy and shows "NOT SAVED TO CLOUD".
- Cloud stores one JSON copy per account (not encrypted beyond Supabase's own). Get written school permission and register with Ghana's Data Protection Commission before holding real pupil data.

## Deploy (Vercel)
1. Push this folder to a **private** GitHub repo and import it in Vercel. No build command. Local mode works now.
2. Cloud (optional): create a Supabase project, run `schema.sql`, then put the project URL and the **anon** key in `config.js` (both are public by design).
3. In Vercel > Settings > Environment Variables add: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `PAYSTACK_SECRET_KEY`, `APP_URL` (your site address). Never put a secret key in `config.js`, in chat or on GitHub. No Paystack public key is needed.
4. Plans: 6 months GHS 1,200 and 12 months GHS 2,400. Subscription unlocks cloud records. Local mode stays free to use.

`PROMPTS.md` holds the original specification prompts.
