# Publishing flow, Discover ranking and revenue (Creator Portal)

> Summary: the stages from publishing an island to appearing in Discover (private version → release → review → published), how Discover evaluates and orders islands, and engagement payout, in-island transactions, the developer wallet and Sponsored Row. Amounts, rates and dates are from the official documentation (checked 2026-12-17) and can change.
> Applies to: UEFN v44.10 | Confidence: Official docs (not checked in a live session)

## Problem / Background
- Publishing is mostly work in Creator Portal and is invisible from code or UEFN settings. Review, genre and thumbnail handling change how an island appears in Discover.
- Income comes from engagement payout and in-island transactions, and Sponsored Row is a cost; rates and payment methods differ.
- This page summarizes the mechanisms. It does not guarantee revenue and is not tax advice. Check the current official pages before deciding anything.

## Solution

### 1. Publishing flow
- Start from `Project > Publish Project` in UEFN (Publish Island in Island Settings in Creative). This first creates a **private version**, which is not reviewed; testers can play it with the private version code.
- In Creator Portal, `Projects > <project> > Publishing > Private Versions`, press `Create release` and pass validation. **You cannot create a release from a private version that contains experimental features.**
- Submission covers Game Details (title, description, genre, tags, how to play), Rating (the IARC questionnaire; answer accurately), Promotional Media (thumbnails, logo, trailer, screenshots and so on; A/B tests possible), Attribution (sources of other developers' assets) and Visibility.
- **Visibility**: Listed (shown on your profile and eligible for Discover), Unlisted (only people who know the island code; not in Discover or search), Manually publish later (publish yourself or schedule). Passing review does not put you in Discover unless Listed.
- Review has two stages: metadata and assets, then gameplay. Metadata violations are reported in the portal and by email; fix and resubmit.
- A genre recommendation may appear at submission. Even if you keep yours, Epic may later change it to match the content (a notice appears in the Releases tab, and the next release shows "Set by Epic"). **Changing the genre starts a 30-day cooldown** (skippable once per island, [PublishingMetadataAndThumbnails](PublishingMetadataAndThumbnails.md)).
- States are Listed / Unlisted / Unpublished. **One island code has only one live release.** Replaced older versions become Unpublished.
- The Playtests tab creates test island codes for private versions. With in-island transactions, `View Entitlements` on a private version lists the items for sale.
- Do not release promotional material externally before publishing (it becomes harder to have it recognized as yours).

### 2. Discover evaluation and ordering
- A newly published island gets a **test period of up to 2 weeks**. It can appear in genre rows and personalized surfaces from the start, and more so as impressions and reactions accumulate. Scoring includes history, so one bad day does not decide it.
- It is then re-evaluated continuously. Poorly performing islands get less algorithmic distribution but remain findable through search, island code, library, favorites and profile. Updates that raise quality can restore exposure. There is also human review; if removed, the portal notifies you.
- Visible metrics: average playtime (capped at 120 minutes per session), concurrent users (CCU), bounce rate (share of sessions shorter than the row's threshold, often 5 minutes), retention, social play, QPTR (playtime-weighted click-through), and unique users over the last 7 days. Evaluation is per-player quality, so a deeply played island can grow with few players.
- **Similar islands are shown less.** If metadata closely resembles an existing experience, a pre-publish warning appears. A thumbnail belongs to the developer who published it first; a title to the developer of an island with "100 unique users in 96 hours" or "150+ minutes of editing in 30 days". Even the original developer can use the same title or thumbnail freely on only **one concurrently published island**. Reusing Verse code, devices and mechanics does not count as similarity.
- **Genre**: an island appears in only one genre row. Game tags do not affect row eligibility. The 13 genres: Adventure & RPG, Battle Royale, Deathrun & Platformer, Horror, Music & Rhythm, Party & Mini Games, Roguelike, Roleplaying & Social, Shooter, Simulation & Tycoon, Sport & Racing, Strategy, Survival.
- **Rows**: editorial (By Epic, Epic's Picks), Recently Played (90 days), For You, Sponsored, genre rows and collections. Rows and order vary with the player segment (age rating, platform, region, personalization consent), and experiments run constantly.
- **Thumbnails**: checked automatically. Avoid plain or gradient backgrounds, untouched screenshots, weapon or item icons pasted without context, and imitations of Epic badges. Good ones represent the content accurately, add personality with text or characters, have backgrounds matching the real look, and show weapons in use ([PublishingMetadataAndThumbnails](PublishingMetadataAndThumbnails.md)).
- **Search**: keyword matching combined with semantic similarity; ordering uses similarity, matches, current CCU, recent search counts and more.
- Main reasons for being excluded from Discover (human judgment): duplication (nearly the same as your own or another island), thin gameplay, thumbnail not matching the content. Fix and republish to become eligible again.

### 3. Engagement payout (official documentation, checked 2026-12-17)
- 40% of net revenue from the Item Shop and real-money purchases goes into the engagement pool, plus 50% of Sponsored Row revenue (100% from the start of the feature until the end of 2026). The pool is distributed to developers' and Epic's islands.
- Formula factors: engaged playtime, island retention, playtime in the week before and after V-Bucks spending in the Item Shop, new player acquisition, and returning player acquisition (not playing for half a year or more). 75% of what an acquired player spends in the Shop over the next 6 months goes to the island. When a player's first day spans several islands, the island reached first through search or a direct link gets it all; through Discover it is split by first-day time. Link attribution covers new players on PC and returning players on PC and mobile only, and is unavailable in the EU.
- Periods are calendar months and payment is 30 days after month end. Ages 18+ only. Participation requires a real-money purchase via Epic Payments in the past 365 days, or having spent 20 dollars or more in Fortnite in the past 365 days (purchases with gift card or account balance do not count). The IP share of a brand island remains even if the brand is removed later.
- **Not eligible**: islands using custom player characters cannot earn payout (in-island transactions are allowed). **Islands published on or after 2026-12-02 that permanently replace player outfits with custom ones are not eligible.** Islands published before that have a grace period until 2027-03-31, but lose it if they add more custom outfits or more uses of them.

### 4. In-island transactions (official documentation, checked 2026-12-17)
- The developer share is normally 50% of V-Bucks value. According to the developer program FAQ it is 100% from 2026-01-09 to 2027-01-31. The dates can change, so check the official page before relying on them.
- The value of one V-Buck is computed monthly as real-money V-Bucks purchases (in USD) minus platform and store fees (from 12% on Epic Games Store to 30% on current consoles, average 26%), divided by all V-Bucks spent. The normal 50% is about 37% of player spending and the 100% period about 74%. Refunds are deducted from the following month. Monthly details appear the month after the sale.

### 5. Payments and tax (official documentation, checked 2026-12-17)
- The default is Developer V-Bucks (developer wallet). Engagement payout and in-island transactions are granted on the same schedule, in units of 50 with remainders carried over. Purchased or earned V-Bucks are spent before wallet V-Bucks.
- Cashing out: after setting up a tax profile and Hyperwallet, the unused granted balance is converted to cash (USD) once, and later payments are cash (irreversible). **The minimum is 100 USD over a 12-month window.** If not reached, you can also keep it as Developer V-Bucks in Fortnite.
- Developer V-Bucks as such cannot be cashed (cashing out is the procedure above) and can be revoked by moderation or account penalties. Payments above the equivalent of 1,750 USD a year require tax profile verification (reset every January 1).
- **If you exceed the limit without a verified tax profile**: the payment of the cycle that reaches it arrives, later ones stop, and the stopped amounts accumulate. **If verification does not pass within two payment periods after exceeding it, they are forfeited and returned to the pool for all developers.** While stopped, the limit is not reset on January 1. Verification takes up to 5 business days.
- The tax interview is run by an outside company (Tax Identity). US developers are reported on a 1099-NEC if 2026 payments total 2,000 USD or more in cash and V-Bucks (C and S corporations may be exempt).
- Engagement payout on the day ownership is transferred goes to whichever side had more engaged playtime that day (UTC days).

### 6. The portal's Monetization page
- Three tabs: Overview, Engagement, In-Island Transactions. Daily estimates are not final, especially for the last 7 days. The portal's engagement figures do not reflect cancellations and refunds of newly acquired players. After an ownership transfer, days you did not own are not visible.
- Transaction metrics: offers sold, unique buyers, conversion rate, ARPDAU (day's payout ÷ unique players that day), ARPPU (day's payout ÷ buyers that day), purchases per buyer.
- Benchmarks (conversion rate, ARPDAU, ARPPU; dates from 2026-08-01): compared per genre or against all genres. Qualifying islands (published, eligible for Discover, reviewed, 50+ sessions that day) are ranked by engaged playtime and the top 10% (at least 50, at most 1,000) form the comparison group. On days a genre has fewer than 50 islands, the all-genre value is used. It is context for trends over weeks, not a target or a guarantee.

### 7. Sponsored Row
- You buy impressions by bidding. Only the island owner can create campaigns and must first accept the Sponsored Content Terms and others. The start date is at least 2 days ahead and at most 14; the end date up to 90 days after start. Set a daily budget and a maximum bid (per 1,000 impressions). Submit at least 2 calendar days before the start date. Bids can be changed until 23:59 UTC the day before; the auction runs daily at 00:00 UTC. You pay only for impressions delivered. No performance guarantee.
- Shown on PlayStation, Xbox, PC, Android, iOS and iPadOS; not on Nintendo Switch, cloud streaming or Fortnite.com, and **never to players under 18**.
- For limits, the auction and interaction with updates see [SponsoredRowCampaigns](SponsoredRowCampaigns.md).

## Anti-patterns
- Trying to publish with experimental features left in.
- Publishing several islands with the same title and thumbnail at once.
- Assuming that passing review puts you in Discover (you must choose Listed).
- Adding or expanding custom outfits without checking the effect on engagement payout.
- Treating portal estimates as confirmed amounts.

## Related
- [PublishingMetadataAndThumbnails](PublishingMetadataAndThumbnails.md), [SponsoredRowCampaigns](SponsoredRowCampaigns.md), [EntitlementsAndOffers](EntitlementsAndOffers.md), [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md)
- Official documentation (checked 2026-12-17): [Developer program FAQs](https://dev.epicgames.com/documentation/fortnite/fortnite-developer-program-faqs-in-fortnite), [Tax profile setup](https://dev.epicgames.com/documentation/fortnite/tax-profile-setup-in-fortnite-creative), [Publishing from Creator Portal](https://dev.epicgames.com/documentation/fortnite/publishing-from-the-creator-portal-in-fortnite-creative), [How Discover works](https://dev.epicgames.com/documentation/fortnite/how-discover-works-in-fortnite), [Engagement payout](https://dev.epicgames.com/documentation/fortnite/engagement-payout-in-fortnite-creative), [Developer wallet](https://dev.epicgames.com/documentation/fortnite/developer-wallet-in-fortnite), [Publishing page features](https://dev.epicgames.com/documentation/fortnite/publishing-page-features-in-fortnite-creative), [Account-level monetization](https://dev.epicgames.com/documentation/fortnite/account-level-monetization-in-fortnite), [Sponsored campaigns](https://dev.epicgames.com/documentation/fortnite/sponsored-campaigns-overview-in-fortnite)
