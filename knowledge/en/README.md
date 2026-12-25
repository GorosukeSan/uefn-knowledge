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
| Writing Verse in general | [Verse coding conventions](uefn/01_VerseLanguage/CodingConventions.md) → [Rollback in failure contexts](uefn/01_VerseLanguage/FailableRollback.md) → [Effect specifiers and no_rollback](uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md) → [Concurrency rules](uefn/01_VerseLanguage/ConcurrencyRules.md) |
| Look up a compile error number | [Compile error numbers and workarounds](uefn/01_VerseLanguage/CompileErrorCodes.md) |
| Look up an error message from a log | [Where to see error logs, and an index by log message](uefn/05_Tooling_AIWorkflow/ErrorLogIndex.md) |
| No error, but it does not behave as expected | [Runtime symptoms and their causes](uefn/01_VerseLanguage/RuntimeSymptoms.md) |
| "It reports success, but the value or position does not change" | [Rollback in failure contexts](uefn/01_VerseLanguage/FailableRollback.md) |
| Make "consume + grant" all-or-nothing | [Atomic updates with transactions](uefn/01_VerseLanguage/AtomicTransactions.md) |
| Events, subscriptions, ending tasks | [Semantics of event and task](uefn/01_VerseLanguage/EventAndTaskSemantics.md) → [Managing the cancelable from Subscribe](uefn/01_VerseLanguage/SubscriptionLifecycle.md) → [Using race / sync / branch and where they bite](uefn/01_VerseLanguage/RaceSyncBranch.md) |
| Designing save data (persistence) | [Reading, writing and changing the schema of save data](uefn/01_VerseLanguage/SaveDataPatterns.md) → [Requirements for persistable types and rules for schema changes](uefn/01_VerseLanguage/PersistableTypeRules.md) → [Choosing a weak_map key](uefn/01_VerseLanguage/WeakMapScopes.md) |
| Changing code of an island that is already published | [Compatibility rules after publishing](uefn/01_VerseLanguage/PublishCompatibilityRules.md) |
| Porting code from an older UEFN version | [Verse API migration when updating UEFN versions](uefn/01_VerseLanguage/VersionMigration.md) |
| Decide how to build entities and components | [Component lifecycle](uefn/02_SceneGraphDesign/ComponentLifecycle.md) → [Attaching several components of the same base to one entity](uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md) → [Routing scene_event](uefn/02_SceneGraphDesign/SceneEventRouting.md) |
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
