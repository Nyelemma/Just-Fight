# New member sign-ups: Google Sheet + email

When someone joins on the Memberships page, they fill in a short form with their details. Then they pay with Stripe. The site sends their details to a Google Sheet owned by Just Fight. Each sign-up adds a new row and emails the gym the details.

## How it works

1. The member clicks **Join Morning / Join Full / Join Kids**. The form asks for:
   - name, email, phone and date of birth
   - an emergency contact
   - any medical notes
   - for kids, the child's name and date of birth
2. `/api/join` checks the form and sends the member to Stripe Checkout.
3. The member's details go to the Google Apps Script web app (`docs/members-sheet.gs`). The script adds a row to the **Members** tab and emails the gym.

The process runs in one of two modes:

| Mode | When | What the gym sees |
|---|---|---|
| **Basic** | Only `MEMBERS_WEBHOOK_URL` and `MEMBERS_WEBHOOK_SECRET` are set | A row and email are sent as soon as someone is sent to payment. They are marked *"Checkout started — payment not confirmed"*. Check Stripe to confirm the payment. |
| **Confirmed** (recommended) | `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` are also set | A row and email are sent only once Stripe confirms payment. They are marked *"Paid"* and include the amount and the Stripe customer and subscription IDs. |

## 1. Create the sheet (5 minutes, on Just Fight's Google account)

1. Create a new Google Sheet called **Just Fight Members**.
2. Go to **Extensions → Apps Script**. Delete the starter code and paste in everything from `docs/members-sheet.gs`.
3. Set two values at the top of the script:
   - `SHARED_SECRET`: any long random string. You'll paste the same value into Vercel.
   - `NOTIFY_EMAIL`: the inbox that should get new-member emails.
4. Pick `testSignup` from the function menu and press **Run**. Approve the permissions it asks for. A test row should appear and a test email should arrive. Delete the test row afterwards.
5. Go to **Deploy → New deployment → Web app**. Set *Execute as*: **Me**, and *Who has access*: **Anyone**. Click **Deploy** and copy the web app URL. It ends in `/exec`.

## 2. Add the settings in Vercel

Go to Project **just-fight → Settings → Environment Variables** and add these for Production:

- `MEMBERS_WEBHOOK_URL`: the `/exec` URL
- `MEMBERS_WEBHOOK_SECRET`: the same secret you set in the script

Redeploy after adding them.

## 3. (Recommended) Only record paid members

The live Stripe account is connected through Supabase's `create-checkout` function. To record only confirmed payments, the site needs its own access to that Stripe account:

1. In Stripe, go to **Developers → API keys**. Create a restricted key with **write** access to *Checkout Sessions*, then add it to Vercel as `STRIPE_SECRET_KEY`.
2. In Stripe, go to **Developers → Webhooks → Add endpoint**:
   - URL: `https://justfight.co.uk/api/stripe/webhook`
   - Event: `checkout.session.completed`
3. Copy the endpoint's signing secret (`whsec_…`) into Vercel as `STRIPE_WEBHOOK_SECRET`. Then redeploy.

## Changing the Apps Script later

If you edit the script, deploy it again using **Deploy → Manage deployments → Edit → Version: New version**. This keeps the same `/exec` URL. A brand-new deployment gets a new URL, which you would then need to update in Vercel.
