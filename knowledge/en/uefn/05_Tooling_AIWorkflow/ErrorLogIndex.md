# Where to see error logs, and an index by log message

> Summary: Where each kind of UEFN error is shown (Message Log, Output Log, log file, Creator Portal), and a list that goes from the text in the log (`ErrRuntime_…`, `Accessed None`, `Disallowed reference` and so on) to its meaning, cause and fix.
> Applies to: UEFN v44.10 (rows that name a version describe that version; the rest v43.00 to v44.10)

## Problem / Background
- Errors show up in different places depending on when they happen, and the text alone often does not tell you what to fix.
- Search this page for the text in your log. Class names and paths change every time, so search for a part that does not change, such as `is not registered` or `Disallowed reference`.
- When there are many errors, fix the first one first. Later ones can be caused by it.
- If there is no message and only the behavior is wrong, look up the symptom in [Runtime symptoms and their causes](../01_VerseLanguage/RuntimeSymptoms.md).

## Solution

### Where to look for each error

Errors are shown as a list in two places: the editor's **Message Log** and **Verse Errors** in the Creator Portal. For everything else, search the **Output Log** or the log file, which holds the same content.

| When it happens | Where to look | Page to use |
|---|---|---|
| Verse build | Message Log (`Window > Message Log`) or `Verse > Verse Build Message Log` | [Compile error numbers and workarounds](../01_VerseLanguage/CompileErrorCodes.md) |
| Session start, Push Changes | "UEFN Validation" in the Message Log. For cook failures, search the Output Log or the log file for `cook_failure` | [Session start and push](#session-start-and-push), [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md) |
| While playing (UEFN session) | The dialog in the editor, the Output Log (`Window > Output Log`) and the in-game Log tab. Also check `Verse Runtime Errors` in the Output Log | [Runtime errors](#runtime-errors-while-playing) |
| While playing (live, private version, playtest) | In the Creator Portal, select the project and open the **Verse Errors** tab under `Technical`. These do not appear in your local editor log | [Runtime errors](#runtime-errors-while-playing) |
| Saving, check-in | `LogValkyrieValidation: Error` and `SourceControl: Error` in the Output Log, and the red banner on the check-in screen | [Saving and check-in](#saving-and-check-in), [Why a check-in stops](CheckinBlockersAndValidation.md) |
| Publishing | Message Log for the validation before upload. `Publishing > Private Versions` in the Creator Portal for the validation of a release | [Publishing flow, Discover ranking and revenue](../04_Gameplay_Platform/PublishDiscoverAndPayouts.md) |
| MCP, Python | The tool's return value (`isError` and `returnValue`). Python `print` goes to `LogPython` in the Output Log | [MCP and Python](#mcp-and-python), [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |

- Verse Errors in the Creator Portal lists the error code, description, number of occurrences, and the first and latest time. You can filter by Live, Playtest and Private Code. Start here when a published island suddenly stops working.

### Where the log file is

The editor log is kept in the file below. After an editor restart the name can get a suffix such as `_2`, so open the most recently updated file.

```
%LOCALAPPDATA%\UnrealEditorFortnite\Saved\Logs\UnrealEditorFortnite.log
```

To list only the error lines that concern your island, use PowerShell:

```powershell
Get-ChildItem "$env:LOCALAPPDATA\UnrealEditorFortnite\Saved\Logs\UnrealEditorFortnite*.log" |
    Sort-Object LastWriteTime | Select-Object -Last 1 |
    Select-String -Pattern 'UEFNValidation: Error|LogValkyrieValidation: Error|SourceControl: Error|VerseBuild: Error|ErrRuntime_' | Select-Object -First 50 -ExpandProperty Line
```

This prints up to 50 validation, revision control, build and runtime errors from the newest log, oldest first. Searching for `Error` alone also returns many lines unrelated to your island, such as `LogHotfixManager`.

### Reading the tables below
- Build errors with a number (3506, 3512 and so on) are not repeated here. Look them up in [Compile error numbers and workarounds](../01_VerseLanguage/CompileErrorCodes.md).
- Messages in quotation marks without code formatting are translations. The editor shows them in its display language.

### Runtime errors while playing

A runtime error is different from a failure in an `if`. It does not go to `else`; the code stops there. How much stops depends on the case; see section 10 of [Concurrency rules](../01_VerseLanguage/ConcurrencyRules.md).

In v44.10 sessions the editor log shows it in the form below. The lines under `Callstack follows:` (`Truncated callstack follows:` when it is long) give the function, file and line number where it stopped, so open that place first.

```
LogVerseFramework: Error: VerseRuntime: ErrorRequested: A runtime error was explicitly raised from user code. (User Message: 'spawn point is missing')

Callstack follows:
	[native] (/Verse.org/Verse:)Err(:[]char)
	MyFolder/my_device.verse StartRound:42
```

| Text in the log | Meaning | Cause and fix | Details |
|---|---|---|---|
| `An unrecoverable Verse runtime error occurred!` | Verse stopped on an unrecoverable runtime error (dialog title) | Find the `ErrRuntime_…` or `ErrorRequested` text from the dialog body or the log in the rows below. MCP does not respond until the dialog is closed | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `ErrorRequested: A runtime error was explicitly raised from user code.` | Your code called `Err()` (v44.10) | It appears when a line such as `Err("spawn point is missing")` is reached. The text you passed is in `(User Message: '…')`. Fix why the assumption broke, or drop `Err()` and report it as a failure or a return value | [Returning success and reason](../01_VerseLanguage/OutcomeTypes.md), section 5 |
| `ErrRuntime_Internal: An internal runtime error occurred.` | An internal runtime error. This alone does not tell the cause | Look up the text in the parentheses that follow (such as `Attempted to instantiate a null class.`) in the rows below | — |
| `ErrRuntime_ComputationLimitExceeded` | Verse ran too long in one tick | Put `Sleep(0.0)` inside large work to split it over frames. Also review code that appends to an array one item at a time | [Processing time by way of writing in Verse](../01_VerseLanguage/VersePerformancePatterns.md), section 4 |
| `ErrRuntime_IntegerBoundsExceeded` | The int range was exceeded | A float that is too large is converted with `Floor[]` or similar. Check the range before converting | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `Value exceeds the range of a 64 bit integer.` | An int beyond 64 bits was used | Check that it fits before turning it into a string or passing it to `Mod`, `Quotient` or `Clamp` | [verse-language/int](../../verse-language/int.md) |
| `ErrRuntime_Internal … Structured data request failed - Disallowed type` | The response type given to a conversation AI is not allowed (v43.12) | Remove `string` and ordinary classes from the types used with `ai_session.Prompt` and `RegisterAction`. Use `message` for text | [AI NPCs and conversations](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md) |
| `Attempted to instantiate a null class` | Something was created from an empty type | The class that a field such as `castable_concrete_subtype` pointed to was deleted, so the reference is empty. Set the value again or remove the part | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1.1 |
| `Attempt to read a NULL value` | A field with no value was read | A component with required fields was added in the editor while the game was running. Stop the game before adding it | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1.1 |
| `Accessed None trying to read Class` | An old item read a class that was rebuilt and discarded | Items given out before Push Changes are still in inventories. Remove the items you gave out in `OnEndSimulation` | [Retaining, holding and drop control for custom items](../04_Gameplay_Platform/CustomItemRetentionAndDrop.md), section 1 |
| `not valid (pending kill)` | A component or entity that is gone was touched | A loop started with `spawn` from `OnBeginSimulation` keeps running after the end. Run loops in `OnSimulate` | [What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs](../02_SceneGraphDesign/InitializationAndSelfHealing.md), section 4 |
| `LogEntity: Error` | A component was moved to an entity other than the one it was created for (v44.00) | Nothing stops, but this is announced to be forbidden in the future. Create a new component for each entity | [Attaching several components of the same base to one entity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) |
| `(Rolling Back)` | The code containing that `Print` was rolled back | Not an error. If a value does not change, check whether you write it inside an `if` condition or `not`. A `Print` just before `Err()` stops the code also gets it (v44.10) | [Rollback in failure contexts](../01_VerseLanguage/FailableRollback.md) |

Reading or writing save data with a player who has left as the key is also a runtime error. Check `Player.IsActive[]` first ([Reading, writing and changing the schema of save data](../01_VerseLanguage/SaveDataPatterns.md), section 1).

### Session start and push

Even when the build passes, validation or the cook can stop you. First find out which of the two it was. When the cook succeeds too, the log says `Successfully activated content on all platforms`.

| Text in the log | Meaning | Cause and fix | Details |
|---|---|---|---|
| `FlowStep_RunLocalValidation():` followed by "validation failed" | The validation before upload failed | The cause is on another line. Search for `UEFNValidation: Error` to see which property of which asset | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |
| `ValkyrieValidator_Properties` | A property that UEFN does not let you change was changed | Return it to the default. `Asset Actions > Fix Validation Issues` in the Content Browser can also fix it | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |
| `AssetCheck: Error:` followed by "uninitialized property" | A required `@editable` has no value | The same line names the field and the component. Even if 0 is fine, enter another value and then set it back to 0 | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1.1 |
| `Disallowed reference` (`AssetValidator_AssetReferenceRestrictions`, `FortValidator_FortExposedAssets`) | An asset or class that is not allowed is referenced | Remove the reference. Unused test levels and references to deleted devices also count | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |
| `cook_failure`, `Failed import for entity` | Another package references a deleted entity | Remove the reference and save again | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |
| `Script error 3506: Unknown member '…' in '…'` | The editor build passes, but the server-side build cannot find a field of the WBP | Save the WBP again and check that the field name is in the `.uasset` | [UMG Verse fields and View Binding](../03_UI_Presentation/UMGVerseFieldBinding.md), section 10 |
| `invalid class export ... BlueprintGeneratedClass` | An `EP_*` prefab was duplicated or moved with generic tools | Do not duplicate it. Use the `*_entity` class generated from the Widget BP | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |
| `CollectionParameter has invalid parameter None` | A CollectionParameter in a material points to nothing | The validation at session start fails. Check the CollectionParameter in that material | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 5 |
| `Failed to stage path …, path is a nested repository`, "some assets must be saved to revision control before upload" | A folder under `Saved` was about to go into revision control | `.loreignore` does not exclude `Saved`. Copy the contents of `.urcignore` into it | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1.2 |
| `Module version has too many staged files after validation. Count: …, Maximum: 1024.` | The number of files is over the limit of 1024 (v44.10) | Merge small, related `.verse` files into one file to reduce the number | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1.3 |
| `All assets must be saved before upload.` | Something cannot be saved, so the upload cannot start | Fix the Verse errors and build, so that saving works again | [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md) |
| `Refresh command is not currently available` | A Verse-only push cannot be used | Switch to Push Changes with assets. If you miss this, you test the old code | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `Timed out attempting to stop game before pushing!` | A match was in progress and the game could not be stopped before the push | The game resumed with the old code. End the session and start it again | [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md), section 3 |
| `Failed: canceled by user` | The push was cancelled on the editor side | The new changes were not sent. Push again after the previous push finishes | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `Verse path '…' has ClassSuper path '…' that is not registered. Nulling out.` | Push Changes rebuilt a Verse class | For a custom item class, old items stay in inventories and multiply. For `umg_widget`, see "Logs you can leave alone" below | [Retaining, holding and drop control for custom items](../04_Gameplay_Platform/CustomItemRetentionAndDrop.md), section 1 |

### Saving and check-in

The most important rule is not to save while the build fails. Saving then can strip the Verse components you placed.

| Text in the log or on screen | Meaning | Cause and fix | Details |
|---|---|---|---|
| `LogValkyrieValidation: Error` | The validation at save failed | Look up the rest of the line (such as `Disallowed reference`) in the "Session start and push" table above | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |
| "This is an experimental feature. Remove it before publishing" | An experimental feature that cannot be published is used | For a camera, replace it with a camera device | [Can you publish it?](../04_Gameplay_Platform/CameraDevicesForPublishing.md) |
| `Autosave disabled due to Verse build errors` | Autosave is stopped by Verse errors | Fix the errors and build | [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md) |
| `Failed to load the Verse class for this device` | The device's Verse class cannot be found | Restore the code and build. If you renamed it on purpose, use Replace in `Tools > Data Recovery` | [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md) |
| `Rollback failed. Continuing to work in editor may result in data loss.` | The rollback after a build failed | Building again crashes UEFN. Do not build again; restart UEFN | [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md), section 2 |
| `Rollback unavailable. Continuing to work in editor may result in data loss.` | The build failed and no rollback is available | Fix the build errors first. Right after making a new clone, also check whether you got old code | [Revision control (Lore) and cautions for AI work](RevisionControlLoreNotes.md), section 9 |
| `Illegal reference to private object: 'Devices_creative_prop_asset …'` | A prefab with a `creative_prop_asset` field is placed in the level | Do not place it in the level; spawn it from Verse at runtime | [creative_prop assets, SpawnProp and swapping appearance](../04_Gameplay_Platform/CreativePropAssetsAndSpawn.md), section 2 |
| "cannot check out" | Someone else has it locked, or it is a new file that is not registered yet | If it is locked, stop saving and tell that person. If it is a new file, "add" it after saving | [Why a check-in stops](CheckinBlockersAndValidation.md) |
| "Other users' checkouts must be cleared" | Another user's checkout remains and blocks the check-in | Reducing validation errors does not clear it. Find out whose lock it is | [Why a check-in stops](CheckinBlockersAndValidation.md), section 1 |
| `AssetCheck: Error:` … `(WorldPartitionChangelistValidator)`, with "the world references a spatially loaded actor" | The validation at check-in found a data layer or spatial loading mismatch | Turn off `Is Spatially Loaded` on things that Verse references. Problems unrelated to your change also appear | [Why a check-in stops](CheckinBlockersAndValidation.md), section 2 |
| `Failed to sync file` | A file was synced with `lore` while UEFN was open | Close UEFN without saving, then try again | [Detecting and recovering from entities that arrive with all Verse components gone after sync or merge](StrippedVerseComponentsAfterMerge.md), section 2 |

### MCP and Python

These messages appear in the tool's return value more often than in the log. When an AI is doing the work, ask it to show you the returned text as is.

| Text | Meaning | Cause and fix | Details |
|---|---|---|---|
| `Request timed out` | It did not finish within the response time. Not necessarily a failure | `StartSession` and `PushChanges` continue in the background. Do not repeat the call; check the state with `GetSessionStatus` | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `Server unavailable` | MCP is not responding | Check whether the editor shows a dialog, and have a person close it. If shaders are compiling, wait until they finish | [MCP tool read/write behaviours that are easy to misread](McpToolBehaviorQuirksV43.md), section 8 |
| `the Unreal Editor is running a slow task` | The editor is doing heavy work such as autosave (v44.10) | Wait a little and call again | [Classic device and class designer settings](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md), section 9 |
| `Tool '…' not found` | The tool name was passed in the wrong form | Put the full name in `toolset_name` and only the short name in `tool_name` | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `No connected session to push to` | The session is disconnected | Start over from `StartSession` | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `not in a startable state` | Not connected yet, or the game is already running | Check `GetGameState`. If it is `Running`, `StartGame` is not needed | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `No client log was found` | There is no client log | Read Verse `Print` output with `GetVerseOutput` or under `LogVerse` in the editor log | [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md) |
| `No game viewport world is running.` | The call did not say which client | Pass an id from `ListClients` as `client_id` | [What MCP can and cannot do](McpCapabilityMatrix.md) |
| `Could not attach component` | A component derived from the same base is already attached | Put it on a child entity | [Attaching several components of the same base to one entity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md) |
| `is not valid BaseComponent` | The reference does not point to a component | After a rename, get the reference again. Entity tools cannot read nested contents | [MCP write support per @editable type](McpEditableTypeMatrix.md) |
| `not an allowed value` | The device option does not accept that value | Write asset fields such as a sequence with `ObjectToolset.SetProperties` | [Classic device and class designer settings](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md) |
| `Asset does not exist` (when saving) | You tried to save an entity or a new external actor | Save entities with `execute_python`. Save new external actors in the editor | [Verifying MCP writes](McpWriteVerification.md), section 4 |
| `paths do not cross object references` | You tried to read a property behind a reference in one call | Read the reference first, then read again with the returned object as the target | [MCP tool read/write behaviours that are easy to misread](McpToolBehaviorQuirksV43.md), section 2 |
| `Rejected: … 'time.sleep(...)' blocks …` | A wait that would block the editor was refused before running | Use `await asyncio.sleep(...)` | [UEFN's Python environment](UnrealPythonPluginInternals.md) |
| `imports must be at the top level of the script` | There is an `import` inside a function or `try:` | Move the `import` to the top level of the script | [UEFN's Python environment](UnrealPythonPluginInternals.md) |
| `LogGatherTextFromVerseCommandlet: Failed to build Verse scripts` | Localization export stopped at the Verse build | Make the build pass first | [UI text and localization](../03_UI_Presentation/UITextLocalization.md) |

### Logs you can leave alone

You do not need to stop working for these. Some similar messages do need fixing, so use the third column to tell them apart.

| Text in the log | Why it can be left | How to tell | Details |
|---|---|---|---|
| `ClassSuper path '/verse.org/SceneGraph/UI/umg_widget' that is not registered. Nulling out.` | It appears every time, even when all is well (v43.00) | If it names your own class, such as a custom item, it needs attention | [UMG Verse fields and View Binding](../03_UI_Presentation/UMGVerseFieldBinding.md), section 8 |
| `MapCheck: Error:` with "the world references a spatially loaded actor", and warnings about missing LODs | It says `Error`, but it does not stop publishing | The ones reported by the check-in validation do stop the check-in | [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |

Sources: https://dev.epicgames.com/documentation/en-us/fortnite/debugging-and-troubleshooting-in-verse / https://dev.epicgames.com/documentation/fortnite/technical-performance-in-fortnite / https://dev.epicgames.com/documentation/fortnite/user-interface-reference-for-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/34-30-fortnite-ecosystem-updates-and-release-notes

## Anti-patterns
- Fixing from the last line of the log alone. "Validation failed" and `cook_failure` only report the result; the cause is on an earlier line.
- Searching your local Output Log for a problem on the published island. It only has UEFN sessions; use Verse Errors in the Creator Portal.

## Related
- [Compile error numbers and workarounds](../01_VerseLanguage/CompileErrorCodes.md)
- [Runtime symptoms and their causes](../01_VerseLanguage/RuntimeSymptoms.md)
- [Validation errors at session start and save, and asset corruption](../04_Gameplay_Platform/SessionValidationErrors.md)
- [Live-session verification and how to take logs](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md)
- [Safe procedures for Verse build, save and sync](VerseBuildAndSaveSafety.md)
- [Why a check-in stops](CheckinBlockersAndValidation.md)
- [Connection and call safety rules for UEFN MCP](McpConnectionAndCallSafety.md)
