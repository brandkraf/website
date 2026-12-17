# Ad tracking for the ads landing page

Covers www.brandkraf.com/ugc-landing-page (BM) and /en/ugc-landing-page (EN).
Code: `apps/web/src/lib/adTracking.js` (browser), `supabase/functions/bk-signal/index.ts`
(server), `supabase/ad-tracking.sql` (enquiry log), admin page `/admin/ad-enquiries`.

Nothing is sent to Meta, TikTok, Google Ads or Clarity until its ID is filled in (section 3).
GA4 already runs on the whole site.

**Setup status (2026-12-10):** the Meta pixel, the server copies and the enquiry log run on
the live site. Supabase is set up: `ad-tracking.sql` has been run, `bk-signal` is deployed
with Verify JWT off, the secrets `META_PIXEL_ID`, `META_CAPI_TOKEN` and `ADMIN_EMAILS` are set,
new sign-ups are off, and the Site URL is https://www.brandkraf.com (so a password reset
email from Supabase signs the admin in there; then change the password on `/admin`).
The Events Manager test (section 4) was done on 2026-12-10: Meta accepted the test Lead and
the test Purchase (RM1) sent from Admin > Ad enquiries. Clarity (project `zqoru3qdkm`) was
added the same day, and so was `GA4_API_SECRET` (3.2): the test lead and purchase sent at
04:01 UTC showed in GA4 Realtime.

**Google Ads (2026-12-16):** account 913-741-3484 (MYR, Malaysia Time), linked to GA4
property 546200698. Its conversion action "WhatsApp tap" (Contact goal, primary, count One,
value RM1, 30-day click window) is `AW-18637948646/19pDCLOSxs0dEOaNordF`, set in
`adTracking.js`. Google Ads was also added as a destination of the site's Google tag
(`G-PYXG7BHCNC`) in Google's own tag settings, so Ads receives page views from every page
where GA4 runs. The conversion itself is sent only from the two landing pages, on a WhatsApp
tap. Do not also import GA4's `whatsapp_click` into Google Ads (it would count each tap twice).

## 1. What is measured

| Event (Meta name) | When | Sent to |
|---|---|---|
| PageView | The landing page opens | Meta pixel + Conversions API (same event ID, counted once), TikTok. GA4 counts its own page_view. |
| ViewContent | The visitor scrolls to the packages (or "what's included") section. Once per page view. | Meta pixel + Conversions API, TikTok, GA4 `view_content` |
| WhatsAppClick | Any WhatsApp button on the page is tapped | Meta custom event (pixel + Conversions API), GA4 `whatsapp_click`, TikTok ClickButton, Google Ads conversion (if set up), Clarity event |
| Lead | Staff confirm in the admin that the WhatsApp message really arrived | Meta Conversions API, GA4 `generate_lead` (if the GA4 secret is set) |
| Purchase | Staff record the payment (amount in RM) in the admin | Meta Conversions API, GA4 `purchase` (if the GA4 secret is set) |

**A WhatsApp tap is never sent as a Lead.** The visitor may open WhatsApp and not send
anything. A Lead is sent only when a person on the team marks the enquiry as verified.

### How an enquiry is followed from the ad to the sale

1. The visitor arrives from an ad. The ad's `utm_*` parameters and click ID (fbclid, gclid,
   ttclid) are kept in their browser for 90 days.
2. They tap a WhatsApp button. The message they are about to send ends with a short
   reference, for example `Ref: 7KQ2XM`. The tap is logged under that reference with the
   ad it came from.
3. The message arrives on the BrandKraf WhatsApp. Staff open **Admin > Ad enquiries**,
   search the reference and press **Verified lead**. Meta receives a Lead for that visitor.
4. When they pay, staff press **Paid** and type the amount. Meta receives a Purchase with
   the value.
5. The Ad enquiries page shows taps, verified leads, customers and revenue per ad. Type in
   what each ad spent and it shows the cost per lead and the customer acquisition cost.

## 2. What you need to give or set (one time)

Public IDs go into the code (send them to the developer). **The Meta access token is a
secret: never put it in the code, a chat or an email.** Only paste it into Supabase.

| Item | Where to find it | Where it goes |
|---|---|---|
| Meta dataset (pixel) ID | Meta Events Manager > Data sources > your dataset > the number under its name | `META_PIXEL_ID` in `adTracking.js`, and the Supabase secret `META_PIXEL_ID` |
| Meta Conversions API token | Events Manager > the dataset > Settings > Conversions API > Set up manually > Generate access token | Supabase secret `META_CAPI_TOKEN` only |
| Microsoft Clarity project ID | clarity.microsoft.com > New project (website www.brandkraf.com) > Settings > Overview > Project ID | `CLARITY_PROJECT_ID` in `adTracking.js` |
| GA4 Measurement Protocol secret (optional) | GA4 Admin > Data streams > the website stream > Measurement Protocol API secrets > Create | Supabase secret `GA4_API_SECRET` |
| TikTok pixel ID (optional) | TikTok Ads Manager > Tools > Events > Web events | `TIKTOK_PIXEL_ID` in `adTracking.js` |
| Google Ads ID and label (optional) | Google Ads > Goals > Conversions > New conversion action (Website, manual) for WhatsApp taps > Tag setup > Install the tag yourself | `GOOGLE_ADS_ID` and `GOOGLE_ADS_WHATSAPP_LABEL` in `adTracking.js` |

## 3. Setup steps, in order

### 3.1 Supabase (enquiry log and Conversions API)

1. **SQL Editor > New query**: paste all of `supabase/ad-tracking.sql`, press Run. It is safe
   to run again later.
2. **Edge Functions > Deploy a new function > Via editor**: name it `bk-signal`, replace the
   sample code with all of `supabase/functions/bk-signal/index.ts`, deploy. Then in the
   function's settings turn **Verify JWT off** (the admin actions check the login
   themselves; the page's own events must work without one).
   With the Supabase CLI instead: `supabase functions deploy bk-signal --no-verify-jwt`.
3. **Edge Functions > Secrets**, add:
   - `META_PIXEL_ID`: the dataset ID
   - `META_CAPI_TOKEN`: the token from Events Manager
   - `ADMIN_EMAILS` (recommended): the logins allowed to mark leads and payments,
     comma-separated
   - `GA4_API_SECRET` (optional)
4. **Authentication > Sign In / Providers**: check that **Allow new users to sign up is off**.
   Every signed-in account can open the admin pages, so nobody outside the team may create
   one.
5. Check the function: open
   `https://xweoognqlpvafyxhzvgz.supabase.co/functions/v1/bk-signal` in a browser. It should
   show `"meta":true` (and `"log":true`). `"test_mode":true` means `META_TEST_EVENT_CODE`
   is still set.
6. In `apps/web/src/lib/adTracking.js` set `SIGNAL_URL` to that address and fill in the IDs.
   Then build and publish the site.

### 3.2 GA4

GA4 (`G-PYXG7BHCNC`) runs on the whole site. To get verified leads and sales into it too:

1. GA4 Admin > Data collection and modification > Data streams > the website stream >
   **Measurement Protocol API secrets** > **Create** (accept the user data collection
   acknowledgement if asked). Save the secret value in Supabase as the secret
   `GA4_API_SECRET`; never in code or chat.
2. Admin > Data display > Events > **+ Create event**: name `generate_lead`, switch on
   **Mark as key event**, choose **Create with code** (the server already sends it), then
   **Create**. This works before the event has arrived. `purchase` is a key event by default.
3. GA4 answers 204 even when the secret is wrong, so check a new lead in Reports >
   **Realtime** (the "Event count by Event name" card covers the last 30 minutes).

`whatsapp_click` can be a key event too, but if GA4 is linked to Google Ads, import it as a
secondary conversion only, so Google doesn't optimise for taps as if they were leads.

### 3.3 Clarity

Clarity loads only on the ads landing page. Recordings and heatmaps can be filtered by
`utm_source`, `utm_campaign` and `utm_content` (custom tags), and by the `whatsapp_click`
and `view_content` events. Keep Clarity's masking on its default (Balanced or Strict).

## 4. Test in Meta Events Manager before spending

1. Events Manager > your dataset > **Test events**. Copy the test code shown under
   "Confirm your server events are set up correctly" (it looks like `TEST12345`).
2. Open this address on your phone or computer, with your own code:
   `https://www.brandkraf.com/ugc-landing-page?meta_test=TEST12345&utm_source=meta&utm_medium=paid_social&utm_campaign=test&utm_content=test-ad`
3. In Test events, check:
   - **PageView** from the browser and from the server, marked as deduplicated (one event).
   - **ViewContent** after you scroll down to the packages.
   - **WhatsAppClick** when you tap a WhatsApp button. WhatsApp opens with the message and
     a `Ref:` line at the end. You don't need to send it.
   - **No Lead** at this point. That is correct.
4. Open **Admin > Ad enquiries**, paste the same test code into **Meta test code**, find the
   reference from the WhatsApp message, press **Verified lead**: a **Lead** (server) appears
   in Test events. Press **Paid**, type a small amount such as **1**: a **Purchase** appears
   with the value.
5. Clean up: delete the test row (bin icon) and clear the test code field. This removes the
   row from your enquiry log only; Meta keeps the events it received.

Test events are **not** kept apart from real ones: Meta says events sent with a test code
"are not dropped" and still count in Events Manager for targeting and ad measurement. So
test before the ads start, keep it to one round, and use a tiny amount for the test payment.
The test code only lasts for that browser tab. The free Meta Pixel Helper extension for
Chrome shows the browser events too.

## 5. Ads Manager

- **Before verified leads build up:** in Events Manager > Custom conversions, create
  **"WhatsApp tap"** from the custom event `WhatsAppClick`, category **Contact** (not
  Lead). Use it as the optimisation event at first.
- **Once there are verified leads:** optimise for **Lead** instead. Meta needs about
  50 results per ad set a week to leave the learning phase, so switch when the ad sets
  reach that.
- **Columns to add:** Leads, Cost per lead, Purchases, Purchase conversion value, Cost per
  purchase, Purchase ROAS.
- Meta credits a Lead or Purchase to an ad only within its attribution window (7 days
  after the click by default), so mark leads and payments in the admin on the day. The
  admin's own report is not limited by that window.

## 6. Ad URL parameters (one per ad, so each creative is measured)

Name each ad clearly, for example `bm-talent-approve-v1`: the ad name becomes `utm_content`.

**Meta** (Ad > Destination > URL parameters):

```
utm_source=meta&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_term={{adset.name}}&utm_content={{ad.name}}&utm_id={{campaign.id}}&ad_id={{ad.id}}&placement={{placement}}
```

**TikTok** (Ad > Destination > URL > Add URL parameters, custom):

```
utm_source=tiktok&utm_medium=paid_social&utm_campaign=__CAMPAIGN_NAME__&utm_term=__AID_NAME__&utm_content=__CID_NAME__&utm_id=__CAMPAIGN_ID__&ad_id=__CID__&placement=__PLACEMENT__
```

**Google Ads** (Campaign settings > Campaign URL options > Final URL suffix; keep
auto-tagging on). Type each campaign's name in place of `CAMPAIGN-NAME`:

```
utm_source=google&utm_medium=cpc&utm_campaign=CAMPAIGN-NAME&utm_term={keyword}&utm_content={creative}&utm_id={campaignid}&ad_id={creative}
```

The page also keeps fbclid, gclid and ttclid, which the platforms add themselves.

## 7. Daily routine for whoever answers WhatsApp (2 minutes)

1. A message arrives ending with `Ref: XXXXXX`: open **Admin > Ad enquiries**, search the
   reference, press **Verified lead**. Adding the customer's phone number is optional; it
   helps Meta match the lead and is stored only scrambled (hashed).
2. When they pay: search the reference, press **Paid**, type the amount in RM.
3. Check the mark under the status: **Lead sent to Meta** (or **Purchase sent to Meta**)
   means Meta accepted it. A red or orange mark means Meta did not take it, and says why;
   pass that on to whoever looks after the site.
4. Spam, wrong number or not a real enquiry: press **Not a lead** (undo is possible).
5. No reference in the message (deleted, or the customer came another way): ask how they
   found BrandKraf. Without the reference it can't be linked to an ad.

## 8. Reading the numbers

On **Admin > Ad enquiries**, pick the period (7, 30, 90 days or all). In **By ad**, type
what each ad spent in that period (from Ads Manager). The page shows, per ad and in total:

- **Cost per verified lead** = spend ÷ verified leads
- **CAC (customer acquisition cost)** = spend ÷ paying customers
- **Return** = revenue ÷ spend

The admin count and Ads Manager will differ a little: Ads Manager only counts results inside
its attribution window and the people Meta could match, while the admin counts every
reference. For decisions on budget, use the admin's CAC.

## 9. Privacy

The landing page footer says that Google, Meta and Microsoft Clarity measure the ads, and
links to the privacy policy (section 8, Cookies and tracking). The enquiry log keeps the
visitor's IP address and browser details only to match a later Lead or Purchase, and drops
them 180 days after the last tap. Phone numbers are stored only as a hash. Website visitors
cannot read the log; only signed-in admins can.

## 10. If something looks wrong

- **No server events:** open the function address (3.1 step 5). `"meta":false` means a
  secret is missing. Check `SIGNAL_URL` is set in `adTracking.js` and the site was
  published after.
- **Only server events, no browser ones:** normal for visitors with an ad blocker or strict
  tracking protection. That is what the server copy is for.
- **"This login may not mark leads or payments" in the admin:** add that login to
  `ADMIN_EMAILS`.
- **"Please sign in to the admin again":** the login has expired; sign out and in.

Sources: Meta [server event parameters](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event),
Meta [Conversions API for business messaging](https://developers.facebook.com/docs/marketing-api/conversions-api/business-messaging),
Meta [Graph API v26.0](https://developers.facebook.com/docs/graph-api/changelog/version26.0),
TikTok [UTM parameters](https://ads.tiktok.com/help/article/track-offsite-web-events-with-utm-parameters).
