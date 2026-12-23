# Live-session verification and how to take logs

> Summary: How to write down the stages from "the build passed" to "it worked in the game", the log format, getting live-session logs, and isolating causes such as invisible collisions.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- Zero BuildAll errors does not prove it works in the game. Placement, tag and setting omissions are not detected.
- Verse cannot write files, so time-series behavior is hard to take out.
- With only failure-path Prints, you cannot get a time series of the normal path.

## Solution

### 1. Record the stages of success separately (the table of stages is item 3 of [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md))
- Record "BuildAll errors 0", "diagnostics empty array", "placed in the level", "verified in a live session" and "reviewed by a person" as distinct things. For what each stage means and how to check that a new file is part of the build, see the page above.
- Do change work in the order: check in to source control, run the script, check the log, save, Validation.

### 2. Log format
- Give every Print a fixed prefix such as `[component name]` and write "what happened / what is missing". Do not let missing prerequisites (no component, device not set, missing child entity) fail silently.
- Emit a failure log only once per target (do not spam it in a loop).
- When investigating, output values at separate points in time (for example the entity position and character position, and the in-Volume check, right after teleport arrival and at 0.5, 1, 2 and 5 seconds). Cases where the entity and the character body diverge were found this way. Decide adjustment values such as a detection offset from the average of the logs too.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /UnrealEngine.com/Temporary/SpatialMath }

# Print the position on arrival and seconds later with a fixed prefix
arrival_probe_device := class(creative_device):
    @editable
    Teleporter:teleporter_device = teleporter_device{}

    # Wait after the previous print (s): 0, 0.5, 1, 2, 5 s after arrival
    ProbeWaits:[]float = array{0.0, 0.5, 0.5, 1.0, 3.0}

    OnBegin<override>()<suspends>:void =
        ArriveSubscription := Teleporter.TeleportedEvent.Subscribe(OnArrived)
        defer:
            ArriveSubscription.Cancel()
        Sleep(Inf)

    OnArrived(Agent:agent):void =
        spawn{ Probe(Agent) }

    Probe(Agent:agent)<suspends>:void =
        for (Wait : ProbeWaits):
            Sleep(Wait)
            Now := GetSimulationElapsedTime()
            if (Character := Agent.GetFortCharacter[]):
                Position := Character.GetTransform().Translation
                Print("[arrival_probe] t={Now} x={Position.X} y={Position.Y} z={Position.Z}")
            else:
                Print("[arrival_probe] t={Now} no character")
```

This device prints the position with one prefix from arrival to a few seconds later. Filter by the prefix and you can follow when the position drifted. If there is no character, it still prints a line instead of staying silent.

### 3. Getting live-session logs
- Use MCP session tools to take in-game logs. Verse Print output can be read with `SessionToolset.GetVerseOutput`, and passing `cursor` / `runId` reads only the new part (Partially verified (v43.00, live session)). `GetClientLogEntries` filters by a regex on the component name. Nothing can be taken while the session is Disconnected.
- In v43.00, MCP `StartSession` could start a play session and be used for in-game verification. The start continues even if it returns "Request timed out", and the game starts automatically in about 2 minutes (Partially verified (v43.00, live session)). For steps and cautions, see "play session" in [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md). On v42-series builds there is a record that starting a session from MCP stalled unless in play mode and could not be used for in-game verification.

### 4. Hunting for an invisible collision
- Scan the Collidable of all entities, and sweep a character capsule from grid points to find the height where it hits. An old mechanism no longer in use was still there. An editor ray can hit even when Collidable is turned off.

### 5. Retrieving logs when they cannot be taken out
- There is a method of quantizing position, orientation and so on, packing them into a short string (with a checksum), displaying it on screen and restoring it from a screenshot (Unverified: an idea).

### 6. Verification that drives a live session through MCP should be "triggered by position" (Partially verified (v43.10, live session))
- For entering a zone and the like, teleport to the entrance Volume to trigger it. Calling a feature's internal function directly from MCP is limited to operations that cannot be triggered by position (a ready signal, late joining, and other stand-ins for key input). On paths that called internal functions directly, states that do not normally occur were observed (a conversation screen stayed up even during feature B).
- If the command receiver processes one at a time, do not send in parallel.
- When a verification script reports NG, before fixing the code, check the possibility that "the spec changed and the script's expectation is stale" (read the current design from the log). Also check preparation, such as a new session not holding the prerequisite items.
- After applying changes, confirm that the new code is running (with a new Print, for example) before running verification (the play session in [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)).

### 7. Runtime errors on a server of an unpublished private version cannot be read in your local editor (Unverified: not checked on the admin-screen side)
- The editor log (`Verse Runtime Errors`) and `SessionToolset.GetVerseOutput` show only what belongs to the UEFN session. Prints and runtime errors from a private version (the version before publishing) cannot be seen from this editor.
- Isolate by "whether someone on the same server was normal (corrupted individual state, or Verse stopped globally)" and "which of published version, private version or UEFN session".
- An axis for isolating "the UI does not appear" (Unverified): a look where text (fields written from Verse) is empty and only images (UMG defaults) remain fits the theory that Verse has stopped. But if Verse stopped, everyone on that server would be affected, so it is weak if anyone else is normal. If it breaks individually, suspect a path where stale state remains in the management side of UI that keeps per-player state (adding two screens with input mode `All` to `player_ui` pushes out the earlier one). If a feature checks every 0.5 seconds whether its screen exists and closes it, the symptom looks the same as "cannot open the screen".
- A clue like "the people for whom it does not work hold a specific item" can mean accounts with a test purchase history (→ [EntitlementsAndOffers](EntitlementsAndOffers.md), item 9).
- Causes of Verse stopping globally can be checked mechanically with a script: (1) a `loop` with no `Sleep` / `Await` and no `break` / `return`, (2) a `loop` that spins only on escape paths, (3) a `loop` whose stopping step is in only one branch of an `if`, (4) self-recursion of a function, (5) a cycle where scene events "receive and send", (6) an immediate call from `Subscribe`. In one project there were 0 places that would definitely never stop, and only weak spots such as an unbounded sweep loop were found (they were not the actual cause).
- There is also a pattern where someone waits for a completion event, but if the UI disappears through abort, defeat or forced movement the completion event is never sent, and the waiter stops forever. For code that waits on an event, check in review that a notification is emitted on exit paths other than closing, or that there is a timeout.

### 8. Measured values for session operations (observed on v42.40 and v43.00; Partially verified)
- `StartSession` does not respond until it completes, so issue it from another thread and follow progress with `GetSessionStatus` / `GetGameState` and the editor log. `session=Connected` appears twice (right after the beacon connects, and when the client joins), so the mark that the client has joined is `game=Running`. `StartGame` is not needed. In-game Print goes to `LogVerse` in the editor log (`GetClientLogEntries` returns "no client log").
- `PushChanges(bVerseOnly=true)` takes effect in 22–24 seconds and restarts the simulation (`OnBeginSimulation` runs again). `StartSession` auto-saves unsaved packages. `StopGame` often returns "not available", so disconnect with `StopSession`. If no client connects for 5 minutes, the server shuts down (it happens when the first download is long).
- In v43.00 the toolset names changed to `ValkyrieFortniteToolset.SessionToolset` / `VerseToolset.VerseToolset` (calls separate `toolset_name` and `tool_name`).
- A Verse-only apply may go through only once right after a full apply (the second time gives "Refresh command is not currently available"). A full apply is needed when you add a component. When push is unavailable or the busy editor refuses it, switch to a full apply (with assets, 4–5 minutes).
- Before starting a session, check that the previous MCP command is not left in the inbox (if it is, the inbox's packages are saved on their own and stale commands are re-run).

### 9. For bugs that code reading cannot settle, isolate them by lining up "variants with features removed step by step" (Partially verified (v43.10, live session; the user tried them in turn))
- An input bug that code reading could not pin down over two sessions was converged by distributing five variants with features removed step by step (by rarity, for items) all at once from the start and having the user try them in turn. Each time a hypothesis disagreed with the result table it could be rejected, and it reached the decisive observation "it breaks just by equipping" (→ [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md), item 7).
- For a bug where the broken state does not recover within a session, use a fresh session for each try and try the variant expected not to break first (here, the version with all features in. Trying the feature-stripped versions first broke there and left the rest untestable).
- Keep trial changes separate on the assumption that they will be rolled back, and record only the fixes to keep externally before reverting (→ [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md), item 7). Leave one line in the change history for a trial that did not work, to prevent retrying it.
- **Hand out test items after the round starts** (Partially verified (log timestamp order)). Items handed out right after joining the island had been granted successfully but were removed by the removal of all inventory (`RemoveAllCustomItems`) and restore at round start (about 2 seconds later). They were handed out after round start, and only while waiting before the round the missing ones were re-handed out every 2 seconds. For "it was not given", first check whether the grant succeeded from the log timestamps.

### 10. Use the Esc sidebar and game menu to make testing easier (official docs; not observed in a live session)
- Esc opens the sidebar. The game menu on an island (Create mode) has **Team Select** (choose your own team; in team-battle tests you can put yourself on another team and try it in Play mode), **Respawn**, **Island Settings**, **Back to Hub** and **Start Game**.
- The lobby and the hub show different items (Respawn, Team Select and Back to Hub are in the hub, not the lobby).

## Anti-patterns
- Reporting "done because the build passed".
- Scattering Prints without a prefix.

## Related
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/McpConnectionAndCallSafety](../05_Tooling_AIWorkflow/McpConnectionAndCallSafety.md)
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
