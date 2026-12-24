# Knowledge index (English)

Problem-solving notes for UEFN and Verse. One topic per file; each category's `_Index.md` lists its pages with one-line summaries. To search by keyword, open `search.html` at the repository root.

## How to read
1. Pick a page from "Where to start" below or from a category's `_Index.md`.
2. Read the `Summary` and `Applies to` (the UEFN version it was checked on) lines at the top. If your UEFN is newer, confirm API names and declarations in your local digest files.
3. The writing rules for these pages are in [CONVENTIONS.md](../../CONVENTIONS.md).

## Where to start
| Task or symptom | Read first |
|---|---|
| I want a sample I can use as is | [06 Samples](uefn/06_Samples/_Index.md) |
| Writing Verse in general | [CodingConventions](uefn/01_VerseLanguage/CodingConventions.md) → [FailableRollback](uefn/01_VerseLanguage/FailableRollback.md) → [EffectSpecifiersAndNoRollback](uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md) → [ConcurrencyRules](uefn/01_VerseLanguage/ConcurrencyRules.md) |
| Look up a compile error number | [CompileErrorCodes](uefn/01_VerseLanguage/CompileErrorCodes.md) |
| Look up an error message from a log | [ErrorLogIndex](uefn/05_Tooling_AIWorkflow/ErrorLogIndex.md) |
| No error, but it does not behave as expected | [RuntimeSymptoms](uefn/01_VerseLanguage/RuntimeSymptoms.md) |
| "It reports success, but the value or position does not change" | [FailableRollback](uefn/01_VerseLanguage/FailableRollback.md) |
| Make "consume + grant" all-or-nothing | [AtomicTransactions](uefn/01_VerseLanguage/AtomicTransactions.md) |
| Events, subscriptions, ending tasks | [EventAndTaskSemantics](uefn/01_VerseLanguage/EventAndTaskSemantics.md) → [SubscriptionLifecycle](uefn/01_VerseLanguage/SubscriptionLifecycle.md) → [RaceSyncBranch](uefn/01_VerseLanguage/RaceSyncBranch.md) |
| Designing save data (persistence) | [SaveDataPatterns](uefn/01_VerseLanguage/SaveDataPatterns.md) → [PersistableTypeRules](uefn/01_VerseLanguage/PersistableTypeRules.md) → [WeakMapScopes](uefn/01_VerseLanguage/WeakMapScopes.md) |
| Changing code of an island that is already published | [PublishCompatibilityRules](uefn/01_VerseLanguage/PublishCompatibilityRules.md) |
| Porting code from an older UEFN version | [VersionMigration](uefn/01_VerseLanguage/VersionMigration.md) |
| Decide how to build entities and components | [ComponentLifecycle](uefn/02_SceneGraphDesign/ComponentLifecycle.md) → [OneComponentPerBasePerEntity](uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md) → [SceneEventRouting](uefn/02_SceneGraphDesign/SceneEventRouting.md) |
| Look up one API: when to use it, when it fails, how it behaves | [Verse API reference](verse-api/README.md) |

## Categories
| Category | Contents | Status |
|---|---|---|
| [01 Verse language](uefn/01_VerseLanguage/_Index.md) | Failure contexts and rollback, effect specifiers, concurrency, events, persistence, type design, compile error numbers, version migration | Published |
| [02 Scene Graph design](uefn/02_SceneGraphDesign/_Index.md) | Entity / component structure, lifecycle, event delivery, runtime construction | Published |
| [03 UI and presentation](uefn/03_UI_Presentation/_Index.md) | UMG, HUD, input, cameras, audio, VFX | Published |
| [04 Gameplay and platform](uefn/04_Gameplay_Platform/_Index.md) | Devices, join / leave / rounds, teams, items, publishing | Published |
| [05 Tooling and AI workflow](uefn/05_Tooling_AIWorkflow/_Index.md) | UEFN MCP and Python, PCG, safe build and save procedures | Published |
| [06 Samples](uefn/06_Samples/_Index.md) | Verse you can copy as one file | Published |
| [Verse API reference](verse-api/README.md) | When and how to use each type, notes, declarations and observed behaviour | Published |
| [Verse language items](verse-language/_Index.md) | Types, syntax and specifiers one by one (how to write them, rules, samples, common mistakes) | Published |
| [UE6: Scene Graph](ue6/SceneGraph/_Index.md), [features shared with UEFN](ue6/Features/_Index.md), [plugins](ue6/Plugins/_Index.md) | How to use the UE6 development branch and how it works (UEFN may behave differently) | Published |
