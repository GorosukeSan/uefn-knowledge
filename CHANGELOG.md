# Changelog

## v0.13.2 (2026-12-26)

- Casting a ray: the shape a character is hit as, when `MoveAhead` does not move, that it does not stop for characters, and how `Gap` changes with a sphere.

## v0.13.1 (2026-12-26)

- `/today` and `/en/today` have their own share picture.

## v0.13.0 (2026-12-26)

- Every page has its own share picture with its category, title and summary.
- `string`: embedding a failable expression, `ReplaceAll`, and what `Find` cannot search for. Toolset registry: calling tools from `execute_python`, and the tool counts for v44.10.

## v0.12.0 (2026-12-25)

- `/today` and `/en/today` go to the page shown as the tip of the day.

## v0.11.0 (2026-12-25)

- Search finds functions by name (`Last関数`, `array.Last[]`) and can be narrowed by place (titles, headings, names), by match (as typed, whole words) and by category. `tools/search.py` has the same options (`--in`, `--exact`).
- Expanded the Verse language pages: what can be written where, how specifiers combine, inheritance, parametric types, and the error for each case, in both languages.
- Corrected mistakes in the language pages, including the order of duplicate map keys, failure inside `for`, duplicate enum cases, where `defer` can be written, inheritance of `<concrete>`, and implementing a parametric interface twice.

## v0.10.0 (2026-12-25)

- Added a tip of the day to the top page: one know-how or language page per day.

## v0.9.10 (2026-12-25)

- Rewrote literal translations and unclear terms across the Japanese pages.
- Corrected explanations of `<final_super>`, `<transacts>` and `set`, input phases, `TeleportTo`, and renaming entities, in both languages.

## v0.9.9 (2026-12-25)

- On touch screens, removed the rounded corners between the copy bar and the code.

## v0.9.8 (2026-12-25)

- On touch screens, the copy button has its own bar and no longer covers the first line of code.

## v0.9.7 (2026-12-25)

- Added icon menus in the header for switching sites and languages.
- Removed the title and description from the home page.

## v0.9.6 (2026-12-25)

- Links between pages show the page title instead of the file name. File names and addresses are unchanged.
- Removed the empty module field from the API lists.

## v0.9.5 (2026-12-24)

- The footer links to Gorosuke Report.

## v0.9.4 (2026-12-24)

- The site can draw node graphs and Niagara stacks from text (` ```nodes ` and ` ```niagara ` blocks).

## v0.9.3 (2026-12-24)

- Simplified the device samples: a `creative_device` no longer cancels its subscriptions when the game ends, because Fortnite cleans up after it. Components still cancel in `OnEndSimulation`.
- Code is no longer translated by browsers, and numbers are not turned into phone links.

## v0.9.2 (2026-12-24)

- Fix: NPC conversations. The Persona Modifier is not limited to Custom characters, and `Print` hides the text an NPC says.

## v0.9.1 (2026-12-24)
- `verse-api`: every type page is now written as prose, with when to use it, how to choose, what to watch for and a sample. Function pages that only repeated the declaration moved into the page of their type, and the old addresses redirect there.
- `verse-api`: the package lists now say what each type is for, in both languages.
- New: Raycast (what a line hits, leaving out a character and the items it holds, placing a marker, stopping before a wall).
- Fix: samples were traced step by step for two or more players, repeated use, players leaving halfway, and cleanup.
- Fix: `branch` stops when its function returns while Verse VM is off, and keeps going while it is on.
- Fix: `Player.IsActive[]` still succeeds at the moment a player leaves, so the samples check `GetPlayers()` instead.
- Fix: islands with conversational NPCs can be published since v41.30.
- Fix: device setting names and defaults on the Japanese pages match the v44.10 editor.
- Japanese pages use one word for each term (subscribe, default, index, rollback, effect specifier).
- Site: clearer page titles for search, last-modified dates in the sitemap, and a list of the pages in each section.

## v0.9.0 (2026-12-24)
- `verse-api`: about 100 of the most used types are rewritten as prose: when to use them, how to choose, the order of calls, and what to watch for, with one complete sample per type. The entry page lists them by task.
- `verse-api`: pages that only repeated the declaration are gone. Short functions are now in the table on the page of their type, and the old addresses redirect there.
- `verse-api`: brought in line with the v44.10 digest, with a page of changes per version (Changes) and pages for weapons, items and collision channels.
- New: ErrorLogIndex (look up a message from a log) and RuntimeSymptoms (no error, but wrong behavior).
- 12 new samples: TeamBalance, TagGame, EliminationStreak, DamageZone, CollectAll, HoldToActivate, ChasePlayer, PatrolRoute, BlinkingLight, QuizFloor, ComboCounter, ObjectiveHud.
- Fix: positions in NpcSpawnerDevices are in cm, not meters.
- Fix: `Scale` in a `keyframed_movement_delta` is additive, so the examples write `Scale := vector3{}`.
- Fix: `component.SendDown` reaches that one component only.
- Fix: moving a character. `SetGlobalTransform` works as well as `TeleportTo`; a destination above the floor is what pulls the character back.
- Fix: a component should call device functions from round start. At the top of `OnSimulate` devices are not ready yet.
- Fix: `SetLinearVelocity`, `keyframed_movement_component.Stop`, `ResetOrigin` and `GetPlaybackTime` pages now state what was measured in v44.10.
- Fix: pages that disagreed about subscriptions after a respawn, device calls at start, and `GetPlaybackTime`.

## v0.8.1 (2026-12-24)
- Code blocks no longer carry the "fragment" label. Notes that followed the label stay as plain comments.

## v0.8.0 (2026-12-23)
- All pages state facts directly. Verification labels ("verified", "unverified" and similar), confidence fields, guesses and hearsay are gone.
- `uefn`: very specific cases were removed or made more general, and the page `ShowcaseBuildFromExistingIsland` was removed.
- `verse-api`: the certainty field and the empty "observed behavior" sections were removed. Observed values stay, with the version they were observed on.
- Fix: the error number for calling a `<suspends>` function where it is not allowed is 3512.
- Fix: `SetPresentableToPlayers` takes `?[]player`; the example that passed `false` directly did not compile.
- Fix: the price of an offer can be read by casting `offer.Price` to `price_vbucks` and calling `GetPriceVBucks` (ApiBehaviorGotchas, EntitlementsAndOffers).
- Fix: `TeleportTo` into a standard cube succeeds and the player is pushed out; it does not fail (TeleportAndStasis, TeleportGate).
- Fix: the default `A` of `color_alpha{}` and the timing of subscribed functions after a `race` depend on the Verse VM setting, not on the UEFN version.
- Fix: the range of the ancestor search (Streaming_Registry), and broken table rows in the README.
- `uefn`: when a `defer` does not run without the Verse VM (stopped while waiting in a `race`, `sync` or `rush` in the same function). Samples with that shape now keep the `race` in its own function.
- `uefn`: v44.10 results for `Err()` in a spawned task, the order of class `block`s, `Subscribe` / `Cancel` in a failed condition, and Signals sent in a row.
- Samples: SpeedZone and TeleportGate say which collision profile the area mesh needs; GridSpawner covers prefabs with child entities.
- `tools/check_docs.py` reports verification labels as errors.

## v0.7.4 (2026-12-23)
- The site shows the type-check version as a small note inside the code block, not as a separate line.

## v0.7.3 (2026-12-23)
- `uefn`: handlers for `listenable(tuple())` are written without parameters, because the empty tuple means no arguments (HealthPipeline).

## v0.7.2 (2026-12-23)
- `uefn`: removed unverified and very specific notes from several pages, and made examples more general.

## v0.7.0 (2026-12-23)
- The site can show unlisted pages: encrypted in this repository, opened only with a link that carries the key.

## v0.6.1 (2026-12-23)
- Verse code on the site uses the same colors as the official Verse extension for VS Code.
- Links inside code are underlined only on hover or keyboard focus.
- Fix: `search.html` was cut off in v0.6.0, so the site could not be built.

## v0.6.0 (2026-12-23)
- `verse-api`: the declaration of a type now lists every public member with its description, not only the first line.
- `verse-api`: names in declarations are links. A function opens its page, a field jumps to its row in the table (and back), a type opens its page.
- Fix: blank lines inside code were missing on the site.

## v0.5.1 (2026-12-23)
- Fix: samples now cancel their event subscriptions, and samples that kept old state after a restart reset it first.
- Fix: samples that hide or change something put it back when they end (coin, door, vanishing floor, invisible wall).
- Fix: variations and fragments that did not match the sample they belong to, and facts missing from one language.
- Verse API reference: the character movement components (`fort_locomotion_component` and six others) now mention the v44.10 record that the default character has them; the `SetKeyframes` example passes a zero `Scale`.

## v0.5.0 (2026-12-23)
- `uefn/06_Samples`: all 36 pages now explain why the code is written the way it is (failure and rollback, `for` conditions, lifetimes, what to use as a key).
- Samples: conditions are merged, nested or used as `for` filters on purpose, and the pages say why.
- Fix: CountdownStart no longer starts when a player leaves in the last second.
- Fix: `SortBy` was described as failable.

## v0.4.0 (2026-12-23)
- Pages that match a finished sample on library.gorosuke.net now link to it at the bottom ("See finished code"), in Japanese and English. The table is `tools/library-links.json`.

## v0.3.1 (2026-12-23)
- Fix: the contents panel can be scrolled on phones.

## v0.3.0 (2026-12-23)
- New category `uefn/06_Samples`: 36 complete Verse samples (movement, coins and items, game flow, gimmicks, on-screen UI, reusable parts), each with how to place it and variations.
- New pages: StandardEntities, PlayerEntity, CallOrder, MeshCollision, MeshPartHandle, AbilityParticles, DeviceReplacement, HandPosition, InventorySlots, PlayerStandardInfo.
- Complete samples added to 34 existing pages that had none.

## v0.2.1 (2026-12-23)
- Second read-through of the Japanese pages: unclear sentences, explanations that did not match their code, and header lines that pointed to markers now gathered in `確認したこと`.
- Fixed: `type` (an out-of-range constant is V3509 in a variable or argument, V3510 as a return value), `for` / `sync` / `rush` / `race` (only `for` takes a range), `using` (alias name in the example).

## v0.2.0 (2026-12-23)
- The site moved to https://knowledge.gorosuke.net/ (the old github.io addresses redirect). New design shared with learn.gorosuke.net and library.gorosuke.net.
- Every page now has its own address with its text in the HTML, a title and description, a share card, Japanese / English alternates and a sitemap (`tools/prerender.mjs`). Old `#p=...` links still open the same page.
- Know-how brought up to UEFN v44.10, with new pages in `uefn/01`–`05` (Perception API, ability effects, timelines and performance patterns, chat channels, publishing and payouts, darkness and scan effects, and more).
- New area `verse-language/`: Verse types, syntax and specifiers, one page each, with type-checked samples.
- New area `ue6/`: Scene Graph, PCG, Dataflow and plugins in the UE6 development branch, explained in our own words.
- Verse API reference regenerated from the v44.10 digest, with more observed behaviour.
- Fixed: code blocks inside lists were shown broken.

## v0.1.0 (2026-12-07)
- First structure: README / AGENTS / CONVENTIONS in English and Japanese, offline search GUI (`search.html`), index builder and mechanical checks.
- GitHub Pages: workflow that checks the pages and deploys the search GUI (`tools/build_site.py`).
- Added category `uefn/01_VerseLanguage` (Verse language, 33 pages) in both languages.
- Added category `uefn/02_SceneGraphDesign` (Scene Graph design, 34 pages) in both languages.
- Complete code samples that pass the Verse type checker (marked "type-checked, v44.00"), with "in this case" variants; other snippets are marked as fragments or bad examples.
- Added the Verse API reference (`verse-api/`, 3,137 pages per language) and a separate search index for it.
- Added categories `uefn/03_UI_Presentation` (33 pages), `uefn/04_Gameplay_Platform` (32 pages) and `uefn/05_Tooling_AIWorkflow` (39 pages) in both languages.
- Offline zip edition: unzip and open `index.html`; Verse API pages load without a server.
- AI use: Claude Code plugin (`.claude-plugin/`, `skills/uefn-knowledge/`), claude.ai skill zips (`tools/build_skill.py`) and a command-line search (`tools/search.py`).
