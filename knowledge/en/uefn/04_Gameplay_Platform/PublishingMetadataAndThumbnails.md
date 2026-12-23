# Specifications for publishing metadata, thumbnails and videos

> Summary: the Game Details screen of a release submission (title, description, genre, tags, how to play), the four pre-check states for titles and images (Similarity Warning and others), thumbnail types and sizes, and trailer and gameplay video specs. Numbers are from the official documentation (checked 2026-12-17).
> Applies to: UEFN v44.10 | Confidence: Official docs

## Problem / Background
- Wrong sizes or formats block submission, and similar content gets less Discover exposure after publishing. For the whole flow see [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md).

## Solution

### 1. Game Details screen
- Fields: title, description, genre, island tags, how to play. Make the description specific to this island, not generic or misleading (a short hook first, then the mechanics).
- **Genre**: choose one; it decides which genre row you can appear in. Changing it starts a **30-day cooldown**, which you can skip once per island with "Skip the wait". Another genre may be recommended at submission (not during a cooldown). Even if you keep yours, Epic may align it later.
- **Island tags**: up to 4. They describe the island for search and do not decide the genre row.
- **How to play**: shown as bullet points on the loading screen. The "changes since the previous release" field below is mandatory, not shown to players, and read by Epic and IARC review. Describe user-visible changes.

### 2. Pre-checks (title and images)
| State | Meaning |
|---|---|
| Success | Passed |
| Content Rule Warning | Possible problem; you can proceed, but content review may fail |
| Similarity Warning | Too similar to another developer's; you can proceed, but may be removed from upper Discover rows after publishing |
| Blocked | Rule violation; cannot submit until fixed |

The original developer gets no warning or block. A thumbnail belongs to the developer (team) who published it in Fortnite first; a title to the developer of an island with "100 unique users in the last 96 hours" or "150+ minutes of project editing in the last 30 days".

### 3. Thumbnail types and sizes
| Type | Size | Notes |
|---|---|---|
| Landscape | 1920 x 1080 | Two images: "art with logo" and "art only". PNG or JPG |
| Portrait | 1440 x 1920 | Also two images. Featured slots and mobile |
| Island name logo | 1440 x 608 | Transparent PNG |

- Both "art with logo" and "art only" have been mandatory since 2026-10-22.
- Safe area: in-game tags and CCU overlap the top and bottom, so leave about 200px (about 15%) free. On the "art only" version the logo is placed on top dynamically and cropped, so overlay it and check contrast.
- Not allowed in all-ages images: even mildly sexualized emphasis of chest or buttocks, strongly frightening art, impacts or tracers toward characters, aiming at heads or faces, guns pointed at the viewer or a head, any blood.

### 4. Videos
- **Trailer**: all-ages content is required to be eligible for the Hero carousel and Epic's Picks. Otherwise it still appears on the detail page.
- **Gameplay**: played on the island detail page. Uncut real play including the in-game UI. Content may match the island's age rating.
- Recommended spec: 15 to 30 seconds, MOV, ProRes, original frame rate, 16:9, uncompressed stereo audio.
- Avoid in all-ages trailers: sexual depictions, strong fear (jump scares, grotesque creatures), pain reactions, hits or falls from guns or explosions, any blood.
- The Hero carousel rotates up to 5 islands. Trailers should use the full frame with no text, logos, legal notices or Developed in Fortnite logo overlaid. No in-game UI unless it is a mobile game. Screenshot-like unedited art, no focal point, overcrowding, low resolution or compression artifacts, dim lighting, text-dependent explanations and misrepresentation of the experience are subject to changes.
- No text overlays, editing or unlicensed music in gameplay videos (only Licensed Music Box music). Scenes of only titles or end text are not allowed. Show the pre-game lobby, how the game starts, the map flow and unique highlights.
- Capture: in Replays camera settings you can hide the storm and set the time of day. Film the whole island with the drone free camera or by flying in Create mode (press space twice). Still images for thumbnails are JPG.
- Material: do not use third-party IP, music from official Fortnite channels, or songs with explicit lyrics. Use the "Fortnite" name and logo only in the "Created in Fortnite" form from the guidelines.

## Anti-patterns
- Submitting with a similarity warning left in place.
- Not checking how the logo looks over the "art only" version.
- Trying genres repeatedly (there is a 30-day cooldown).

## Related
- Official documentation (checked 2026-12-17): [Game Details screen](https://dev.epicgames.com/documentation/fortnite/game-details-screen-in-fortnite), [Making thumbnails and videos](https://dev.epicgames.com/documentation/fortnite/making-thumbnails-and-videos-in-fortnite-creative)
