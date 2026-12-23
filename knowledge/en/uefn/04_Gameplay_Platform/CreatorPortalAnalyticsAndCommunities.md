# Creator Portal analytics screens and community posts

> Summary: account-wide analytics (Account Analytics), community analytics, and how to publish community posts into Fortnite with their limits. Each screen is visible to different roles (Owner / Administrator / Publisher). Numbers are from the official documentation (checked 2026-12-17).
> Applies to: UEFN v44.10 | Confidence: Official docs

## Problem / Background
- The analytics, revenue and community screens differ in which roles can see them. When something is not visible, it is often the role rather than a bug.
- Sending a community post into Fortnite changes the text length, image and review conditions.

## Solution

### 1. Layout of Creator Portal
- The content area shows the project list by default. Switch teams (or "no team (just you)") to choose the projects to view. Selecting a project opens its publishing page and project menu.
- Account-wide menu: developer profile, Analytics (up to 10 islands), Monetization, Reports (export analytics for several islands as CSV), Community.
- Campaigns are Sponsored Row campaigns ([SponsoredRowCampaigns](SponsoredRowCampaigns.md)).

### 2. Account Analytics
- Visible to **Owner, Administrator and Publisher**. Collaborators and Playtesters cannot see it. Up to 10 islands at a time, sortable by last publish date and current CCU.
- Active Players: daily unique players (**counted per island**, so one person playing several islands is counted once per island), and CCU (1-minute steps over the last 8 hours, each value being the maximum in that minute).
- Key Metrics table: with change against the preceding period of equal length. Selecting an island goes to its project analytics.
- Trends: Impressions, Clicks, CTR, Plays, 5-minute bounce rate, average session time, Day 1 / Day 7 retention. Breakdowns a metric does not support are greyed out, and selecting one switches to the first supported one. Metrics that cannot be summed across islands show one line per island without a total. Retention is finalized late; days without data appear as grey bands.
- Lifetime Engagement: cumulative since March 2023 regardless of the selected period.

### 3. Community analytics
- Visible to the **Owner** only. Only communities with at least one channel linked to an island are listed.
- Community list: follower count (follows from the developer page count as follows of the first community) and latest activity. Details show reactions, replies, post count and latest activity per channel.
- A project's Community Channels page: a table of posts. Status is In review, Live or Flagged (failed review). Also Highlighted (highlighted in Fortnite), In Lobby (lobby MOTD; up to 90 days after posting), event start and end, and the Interested count. **Interested does not count attendance** (it counts presses before the start; at the start the button becomes Jump In). Updated once a minute; the table can be exported as CSV.

### 4. Community posts (publishing into Fortnite)
- A post has a title, body and optional thumbnail (a llama image if none). Drafts and scheduled posts open from "Drafts & scheduled".
- Choosing "Fortnite & Communities" makes the Fortnite fields mandatory. The **short title is up to 50 characters with no emoji**. The description is up to 1,000 characters, plain text and emoji only (Fortnite supports few emoji, so check the preview). The image is 1920 x 1080 (text overlaps the bottom when shown in the lobby).
- The short title and image appear in the follow feed, developer page, island detail page and lobby MOTD. The two latest posts with the lobby option on fill the first two MOTD slots.
- Events: community-only posts can carry Twitch or YouTube links. Events shown in Fortnite must be held inside Fortnite and cannot have external links. The community event row on the Discover tab is in testing and not shown to everyone.
- Review: posts appear on the web immediately and in Fortnite after review. **Editing a published post removes it from Fortnite until it passes review again.** If it fails, the reason is emailed and you can appeal, or edit and resubmit.
- When you transfer ownership of an island, it can no longer be linked to the previous channels (the channels remain). The new owner creates new channels.

## Anti-patterns
- Treating missing analytics as a bug without checking the role.
- Reporting the Interested count as attendance.
- Casually editing a live community post (it disappears from Fortnite while being re-reviewed).

## Related
- [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md)
- Official documentation (checked 2026-12-17): [Creator Portal overview](https://dev.epicgames.com/documentation/fortnite/creator-portal-overview-in-fortnite-creative), [Account Analytics](https://dev.epicgames.com/documentation/fortnite/account-analytics-overview-in-fortnite), [Communities analytics](https://dev.epicgames.com/documentation/fortnite/communities-analytics-in-fortnite), [Creating content for communities](https://dev.epicgames.com/documentation/fortnite/creating-content-for-communities-in-fortnite)
