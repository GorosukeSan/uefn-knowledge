# Running Sponsored Row campaigns

> Summary: eligibility, numeric limits, the second-price auction, payment, interaction with island updates and conditions that stop a campaign that puts your island in Discover's Sponsored Row. Numbers are from the official documentation (checked 2026-12-17) and change easily.
> Applies to: UEFN v44.10 | Confidence: Official docs

## Problem / Background
- Campaigns are created in Creator Portal. They are invisible from code or UEFN, but island updates, ownership transfers and payment problems stop them, so know them when operating published islands.
- The purpose is to buy exposure for an island that is growing less than expected. Poorly performing islands are removed.

## Solution

### 1. Eligibility and placement
- Only island owners aged 18+ in the developer program can create one. The island must be published, Listed and in good standing.
- Entry is **Campaigns** in Creator Portal. Unavailable without program membership or in bad standing.
- Viewers are signed-in players aged 18+ on PC, iOS, iPadOS, Android, Xbox or PlayStation. The link always goes to the island detail page.
- One campaign per island at a time; several islands can run side by side.
- Reasons an island is not selectable: unpublished, similarity warning, rejected by ad review, removed for poor performance, not the owner.

### 2. Limits
| Item | Range |
|---|---|
| Max bid | 0.10 to 20 dollars |
| Daily budget | 5 to 25,000 dollars |
| Duration | 1 to 90 days |

- A row is expected to show 6 to 12 tiles. One load shows an island of the same developer only once.
- **Second-price auction**: the highest bid wins and pays the next bid plus a small increment. If the next bid is equal or 0.01 dollar below, you pay your own bid.
- Concentrating impressions together makes players overlap and CCU appear more easily.

### 3. Changes, stopping and updates
- Everything can be edited before the start. After the start only the end date and campaign name. Pause up to 7 days; cancellation is possible.
- **Island updates**: publishing a new release does not delete the campaign, but it stops while the new release is in ad review. It resumes on pass; on rejection it stays Active without delivering until a release passes.
- The additional review is section 5 of the Fortnite Developer Rules. An island can pass Discover yet be rejected for Sponsored Row. Breaking rules during a campaign cancels it and can lead to island removal or monetization suspension.
- Poorly performing islands (low CTR in Discover, for example) can be removed. Fix, republish, then create a new campaign.
- An island with an active or unpaid campaign cannot be transferred. Campaign information and past data stay with the owner who created it.

### 4. Payment
- You are charged only for delivered impressions at the winning bid. No prepayment or installments. Charges happen when a threshold is passed and at the end of each day. Accounts over 1,000 dollars total are charged at the end of every day.
- Currency is local where supported, otherwise USD. Tax is added by region. Receipts are emailed to the owner.
- A payment problem stops all running campaigns and blocks new ones. They return the day after it is resolved (UTC).
- If unpaid after a 7-day grace period, all campaigns are cancelled and the amount is deducted from that island's engagement payout.
- 50% of Sponsored Row revenue goes into the engagement payout pool (100% from the start of the feature until the end of 2026).

### 5. Dashboard
- Campaign data updates hourly. Market history graphs are daily, up to the previous day (UTC).

## Anti-patterns
- Treating a delivery stop right after an update as a bug (it is waiting for ad review).
- Planning an ownership transfer of an island with a live campaign.
- Running a campaign again for an island removed for poor performance without fixing it.

## Related
- [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md)
- Official documentation (checked 2026-12-17): [Campaign FAQs](https://dev.epicgames.com/documentation/fortnite/campaign-faqs-in-fortnite)
