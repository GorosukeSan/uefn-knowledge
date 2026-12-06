# Driving a running session over MCP with an inbox, and the levels of verification

> Summary: To inspect Verse running in-game without a human at the controls, write a command JSON into a string property of a component, let the Verse code read and run it and reply with `Print`, then read the reply with `GetVerseOutput`. The live-edit path can stop delivering after a UEFN update. Report verification in three levels: build / in-game MCP / human-operated device.
> Applies to: UEFN v43.12 | Confidence: Partially verified (used for in-session investigation; the cause of commands no longer arriving is unidentified)

## Problem / Background
- Inspecting in-game state (players, saves, teleports, participation, ...) normally needs input on the client screen. MCP cannot press buttons on the client screen.
- A passing build is not the same as correct behaviour in the game (see section 3 of [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).

## Solution

### 1. Building the inbox
- Give an inbox component an `Inbox` (`string`) property and write the command JSON with `EntityToolset.SetComponentProperty`. Live edit delivers it to the session, Verse reads and runs it, and replies with `Print("[<prefix>] ...")`. Read it with `SessionToolset.GetVerseOutput` (use `runId` and `cursor` to get only the current run).
- Give each target (whatever you want to inspect) its own commands. Make the in-game `players` index match the order of `Playspace.GetPlayers()` and print the index in the reply (player names are not available).
- **Use the same path as production**: if input injected through the inbox (keys, clicks) reaches the game even when a screen is on top, it passes through actions that cannot happen in production. Make it go through the UI like production does (and be blocked when production would be).
- Treat the inbox as an add-on so MCP's needs do not constrain the design. Make it removable before publishing (if you add a debug-only field, leave a TODO to remove it before publishing).

### 2. The live-edit path can stop
- The inbox relies on live edit to push editor writes into the session. After a UEFN update (around v43.10; the exact version is unidentified), commands stopped arriving during the session and were only delivered in a batch at the next session start as old commands. Typing into `Inbox` in the details panel by hand did not deliver either. The cause is not identified.
- The workaround is a human operating in-game debug buttons. Prepare a verification procedure for when live edit is unavailable from the start.
- At the start of a round the player can be sent back to a waiting area and drop out of the participants, so starting the debug flow does nothing. Make the debug start wait for the round to begin.

### 3. When MCP cannot press the client screen
- In-game buttons (such as confirming a notice) cannot be pressed from MCP. If a window-automation tool's background click does not work either, press them with a mode that uses the real cursor.
- While a full-screen UI (a guide, dialogue, ...) is open, items cannot be used. Send a close command first.
- When checking things like flight, mind whether the area allows it. When the log alone does not show the position, capture the window with a per-window recording / screenshot tool.

### 4. What the editor cannot see
- The editor log (`Saved/Logs`) and `GetVerseOutput` show only **the UEFN session**. **`Print` output and Verse runtime errors from a pre-release private (Private) server cannot be read from your local editor** (as of v43.12; checking on the Creator Portal side was not done).
- Isolate by asking "was anyone on the same server behaving normally (corrupted individual state, or Verse stopped as a whole)" and "is it the public version, the private version, or the UEFN session". If Verse stops, everyone on that server is affected.
- When "it works locally but not in private", also suspect the difference between the on-disk version and the editor's in-memory version ([StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)).
- Grepping the client log after a session for frequent errors works well (example: `LogMovieScene: Refusing to update an unobservable sequence!` kept appearing every frame). Separate out unrelated UEFN-side errors and ignore them.
- Grants made via MCP are not saved (as of v43.12).

### 5. Report the level of verification
- Three levels: **build** / **in-game MCP** (the AI drove it through the inbox and saw log or recording) / **device** (a human operated it and looked). In a summary legend, use "device" only for what a human operated and saw.
- Mark provisional defaults (values chosen temporarily because the real value could not be obtained) as "provisional" at the top of the record and in the pending decisions, and add a check column to the per-feature table. When no human can verify, stop at a dry-run script that only prints what it would change; anything involving sequences or checking out `.uasset` files is run by a human. Put the backup location and the way to revert (a revert mode in the script) in the same record.
- Values in records and past checks can be stale. Always read device settings from the level (section 9 of [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)).

## Anti-patterns
- Feeding inbox input through a path that differs from production.
- Keep reading missing live-edit delivery as a code bug (check the number of commands delivered in the log).
- Concluding "does not reproduce" for a private-version bug from the local editor log alone.

## Related
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md) (starting play sessions, reflecting changes, getting logs), [LogicVerificationWithoutPlaytest](LogicVerificationWithoutPlaytest.md)
