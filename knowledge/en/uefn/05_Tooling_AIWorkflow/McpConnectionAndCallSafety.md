# Connection and call safety rules for UEFN MCP

> Summary: The settings to connect to UEFN's official MCP, a minimal client that can be written with only the standard library, and the rules for serializing calls and checking return values. Use it when building scripts or agent settings that call MCP.
> Applies to: UEFN v44.00 | Confidence: Partially verified (the section with the official documentation's connection steps was not observed in the editor. the entry-point tools and `call_tool` were checked by running MCP on v44.00. The session behavior table is measured on v43.x and was not re-measured on v44.00)

## Problem / Background
- The MCP server responds on the UEFN editor's game thread (main thread). Sending calls in parallel causes collisions and hangs.
- Some tools report failure not as an exception but in the return value (`isError`, false in `returnValue`). You do not notice a failure unless you look at the result.
- Destructive tools have no Undo guarantee.
- MCP procedures meant for plain UE (C++ LiveCoding, PIE, editing `.uproject`) need to be reinterpreted for UEFN.

## Solution

### Connection settings
- The endpoint is `http://127.0.0.1:8000/mcp` (HTTP MCP, only while UEFN is running). The first cause of "cannot connect" is that UEFN is not running.
- From v43.00, the MCP and Python settings are in the **editor settings** (release notes). You do not need to enable them per project in `.uefnproject`. `.mcp.json` already exists in the Fortnite install folder and does not need to be written (Disputed: the official documentation below creates it with a button). Editing `.uproject` / ini is also unnecessary. Unverified (may have changed since v43): whether the MCP server starts by default at launch.
- When the MCP connection on the Claude side is lost (it disappeared from the server list), you can call `http://127.0.0.1:8000/mcp` directly with a small client of your own like the "minimal client" below (prepare subcommands such as `build` / `call <toolset> <tool> <json>` / `py <file>`). If the editor is running, the MCP server is up (log `Starting MCP server on port 8000`).
- The v44.00 release notes say external AI agents can now be run from the Unreal Assistant inside the editor (procedure and limits are unverified). The list includes `BYOKGenericProvider.BYOKAuthoringLibrary` (add a provider with your own API key: ListProviders / Install / Test and so on) and `AIAssistantEditor.AIAssistantToolset` (GetProjectContext / GetDockedContext). Decide per task whether to connect to MCP from outside or to run the agent inside the editor.
- Passing a path from Git Bash rewrites `/Proj/...` into a Windows path → add `MSYS_NO_PATHCONV=1`.

### Connection steps and external agents in the official documentation (Official docs)
- The settings are at Edit > Editor Preferences > Agentic Workflows > Model Context Protocol. There you find the server state, **Start Server**, **Server Port Number**, the choice of AI to use, and **Generate Client Config**. Generate Client Config creates `.mcp.json` in `.../Fortnite/FortniteGame`. Start the AI's CLI or app from the folder that holds that `.mcp.json`.
- Disputed: this conflicts with "`.mcp.json` already exists and does not need to be written" above. To be safe either way, check whether the file is there and press Generate Client Config if it is not.
- If the default port 8000 collides with another service, change the port on the same screen. The documentation also says to close and reopen the editor to start or stop the server, but the same screen has a Start Server button; which is right is unverified.
- **There is no authentication** (a known issue stated in the official documentation). Any process on the same PC, and any browser page served from `localhost` / `127.0.0.1` / `[::1]`, can call the editor's tools. Do not leave MCP running with an untrusted page open.
- Other known issues (official documentation as of v44.10): the Python toolsets use XYZ (engine coordinates), and leaving the conversion to UEFN's LUF to the AI increases mistakes. An MCP tool call can stall or freeze the editor.
- Play in UEFN is Play-in-Client (PIC), not PIE.
- **An external AI agent can run in the Unreal Assistant panel** (Window > Unreal Assistant, or Assistant on the status bar). UEFN launches it as a local program over the Agent Client Protocol (ACP) and connects it to the editor's own MCP server.
  - Set it up at Editor Preferences > General > Unreal Assistant > External Agent. Choose an agent and turn on Use External Agent; an approval prompt appears. The approval is saved per user, project and command line; with Don't Allow it stays on the Unreal Assistant service.
  - Choices: Claude Code (`claude-agent-acp`), Codex (`codex-acp`), Cursor (`agent acp`), OpenCode (`opencode acp`), Custom (your own command and arguments). The npm adapters are distributed by the ACP project, not Epic. Epic has not tried local models. Chat history is separate per agent.
  - Needed: a running MCP server, Node.js (for the npm adapters), the adapter installed and the agent signed in (both under the OS account that runs the editor). Restart the editor after installing so it picks up PATH. On macOS, start the editor from a terminal.
  - Do not put credentials in the Custom fields (they show up in the panel and the editor log). Pass secrets through environment variables or the agent's own settings file.
  - On Windows it is not found if npm's install location (`npm config get prefix`, `%APPDATA%\npm` by default) is not on PATH. Put the full path of the `.cmd` in Custom (`%APPDATA%` is not expanded), or add it to PATH, quit the launcher from the tray too and start it again.
  - If it says there was no answer for 30 seconds, check that the command is an ACP adapter. If you only get an exit code, run `Log LogAIAssistant Verbose` in the console and read the Output Log. Enter inserts a new line; send with the arrow button. If the panel or the edits are not visible, suspect that the MCP server is not running.

### Reinterpreting plain-UE procedures
| Plain UE | UEFN |
|---|---|
| C++ LiveCoding / rebuild | `SolarisEditor.VerseSourceEditorSubsystem.BuildAll` (success = no Error in the diagnostics array. Item 0 of [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)) |
| PIE | `SessionToolset` (`StartSession` / `GetGameState` / `GetSessionStatus`; push changes with `PushChanges(bVerseOnly=false)`. See "Play sessions" below) |
| AgentSkillToolset | Registered (`ListSkills` / `GetSkills` / `CreateSkill` / `UpdateSkill`. Confirmed on v43.00 and also in the v44.00 list). On v44.00 the descriptions of tools such as `CanvasToolset` ask you to read the procedure skill with this tool before using them. The contents of the MCP server's instructions were not checked |
| PIE input | `InputToolset.ApplyInput` (v44.00. Press or hold keys and Enhanced Input actions. The description says it does not reach clients in another process, but in v44.00 it reached the client of a UEFN play session (v44.00 run) → [McpCapabilityMatrix](McpCapabilityMatrix.md)) |
| Open / create a project | `ValkyrieEditor.ValkyrieProjectManager` (v44.00. The description says it proceeds without showing a confirmation dialog. Do not call it in an editor a human is working in) |
| Generating `.uproject` / ini / `.mcp.json` | Not needed |

### Running a play session (SessionToolset) through MCP (Partially verified (v43.00 on device))
You can start a play session through MCP alone and check runtime behavior with Verse logs. This section is the master for session operation. On v44.00 the toolset is also `ValkyrieFortniteToolset.SessionToolset` (StartSession / StopSession / PushChanges / StartGame / StopGame / GetVerseOutput / GetSessionStatus / GetGameState / GetClientLogEntries, with ListClients added). The behavior in the table below is measured on v43.x and was not re-measured on v44.00.

| Operation | Actual behavior | How to handle |
|---|---|---|
| `StartSession` | Does not finish within MCP's response time and returns "Request timed out", but the launch continues. About 2 minutes from launch to game start (including cooking). **Unsaved maps are also saved** (checked by the umap's modification time. Partially verified (v43.00 editor)). Do not launch when the level holds experimental objects you do not want saved | Do not treat the timeout as a failure. Look at `GetSessionStatus` every few tens of seconds (UpdatingContent → Connected). Completion can also be seen from `Complete Activity: LoadingNewContent` in the editor log |
| Starting the game | The game also starts automatically after launch (`GetGameState` = Running). `StartGame` returns "not in a startable state" | Do not call `StartGame` |
| `PushChanges(bVerseOnly=true)` | Could not be used ("Refresh command is not currently available") | Use `bVerseOnly=false`. This also completed after a timeout display, and the game restarted automatically |
| `PushChanges(bVerseOnly=false)` during a match | Failed at times with "Timed out attempting to stop game before pushing!". Midway through the failure the round restarted with the **old code** and the automatic probe ran again. The session dropped right after | If it fails, treat the output after that as coming from the old code and discard it. Restart with `StopSession` → `StartSession` (about 2 minutes). Wild animals spawned right after sometimes got no AI (Agent), so do not trust results right after a round restart |
| `StopGame` | May show a timeout. After a second `StopGame`, the connection to the server dropped and stayed Reconnecting | If it does not recover, restart with `StopSession` → `StartSession`. A restart has also failed through a beacon connection timeout. In that case run `StartSession` again |
| `GetVerseOutput` | Can read Verse `Print`. Passing `cursor` / `runId` reads only what is newer than last time (paging; runs up to the previous one are skipped) | Give Print a fixed prefix (for example `[R07]`) and filter with a regular expression. It can also be used to wait for launch completion (below) |
| `SceneCaptureToolset.CaptureGameViewport` | Passing `client_id` returns the Fortnite client's screen as a PNG | Pass the client id from `SessionToolset.ListClients` (`BeaconClientsToolset.ListClients` in v43.x. [VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)) |
| `FortPlayerToolset.GetLocalPlayerState` | Needs `client_id`. Without it: "No game viewport world" | Pass the client id from `SessionToolset.ListClients` as `client_id` |
- A long operation (StartSession, PushChanges, StopGame) is not "timeout = failure". Always query the state before the next operation. Do not stack the same call without looking at the state.
- When waiting through the editor log (`<UEFN Saved>/Logs/UnrealEditorFortnite.log`), count `Complete Activity: LoadingNewContent` before the operation, and treat an increase in the count as completion. Failures show up in lines such as `Channel State: .*<failed-word>` (the failure word depends on the editor's display language) or "could not connect to the beacon", so watch for them in the same loop and exit. Do the waiting with a background shell loop (about every 5 seconds) and do not hammer MCP.
  ```bash
  f="<UEFN Saved>/Logs/UnrealEditorFortnite.log"; n=$(grep -c "Complete Activity: LoadingNewContent" "$f")
  for i in $(seq 1 100); do m=$(grep -c "Complete Activity: LoadingNewContent" "$f")
    [ "$m" -gt "$n" ] && break; grep -q "Channel State: .*$FAILED_WORD" "$f" && break; sleep 5; done
  ```
  (Set `FAILED_WORD` to the word for "failed" in your editor's display language; the failure wording in the log changes with that language. The wording was only observed in the Japanese editor, and other display languages were not checked.)
- **Wait on a log marker** (Partially verified (v43.00 on device)): use the first Print of the probe (for example `[P01]`) as a marker, call `GetVerseOutput` every few tens of seconds, and treat the appearance of the marker line as launch completion. You can wait with MCP alone, ignoring the StartSession timeout and without looking at the editor log. To avoid mixing with lines from a previous run, look only after the `cursor` read before launching.
- If Reconnecting does not finish after 5 minutes, restart with `StopSession` → `StartSession`.
- How to check runtime behavior: write a small function per item to check, and attach to one entity unrelated to any zone a component that runs them in order automatically at session start and logs the results. Read the results with `GetVerseOutput`. No human operation is needed and it can be repeated under the same conditions.
- Move players with Verse (`TeleportTo` and so on). In v43.x, synthetic keyboard input did not reach the Fortnite client ([VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)). In v44.00, `InputToolset.ApplyInput` with client_id lets you move, jump, crouch and select the hotbar on the client of a UEFN play session (Partially verified (v44.00): position read over MCP and Verse events; [McpCapabilityMatrix](McpCapabilityMatrix.md)). It cannot rotate the view, so set the facing with Verse `TeleportTo`. Do not send Escape (ApplyInput cannot close the menu it opens, and later input stops working).

### Extra quirks of pushing changes into a play session (Partially verified (v43.00-v43.10 on device))
These supplement the table above. Records from a larger project (a few hundred Verse files).
- `PushChanges(bVerseOnly=true)` passes only about once right after a full push, and after that it is mostly refused with "The Refresh command is not currently available." There was a time when the refusal went unnoticed and verification ran **on the old code**. Make the check script "try a Verse-only push → if refused, do a full push", and after pushing, verify only after you see a mark of the new code (a new Print).
- `bVerseOnly=false` takes 3-5 minutes, and MCP returns "Request timed out" but it proceeds to the end behind the scenes. While waiting, watch the session state with a background script and do other work in parallel. If the game has not started after the push, call `StartGame` (before connection: "not in a startable state").
- Things changed after the push started (such as island settings) do not go into that session. Running BuildAll in the middle of a push collides with what is being sent, so wait for it to complete. A repeated push may be cancelled on the editor side (log `Failed: canceled by user`). In that case the new changes were not sent.
- "Stopping the game" has lasted about 10 minutes until the stop timed out, and pushing again then went through. A long launch may wait 13 minutes and end in Disconnected. Look at the log and restart.
- BuildAll cut the MCP (live editing) route during a session (v43.x; it was `VerseToolset.BuildAll` then). Checking in the game requires a push.
- The log file name changes when the editor restarts (`_2` and so on at the end). A script that watches the log should pick the newest file.
- When the session is disconnected, `PushChanges` fails with "No connected session to push to". Start again from `StartSession` (Partially verified (v43.10 on device)).
- `bVerseOnly=true` may pass and still result in "Verse hot reload failed". In that case switch to a full push or rebuild the session.
- Waiting for launch and push completion was stable with a script that waits up to about 10 minutes at 10-second intervals until a receiving point you built on the game side (a tool of a component made for MCP) answers. Whether the cook succeeded can be checked by filtering `LogsToolset.GetLogEntries` with `LogValkyrieSummary: (Server Summary|Failed)|cook_failure|Script error` (moved to `Engine.LogSubsystem.GetLogEntries` in v44.10) (item 1 of [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)).
- `GetVerseOutput` also kept output of another project from the previous day. Always read only this run with `runId` and `cursor`.
- MCP went down right after a validation failure and did not come back even with a client-side reconnect, but came back a little later. Do not immediately resend the work; look at the editor dialogs (call safety rule 7) and the log.
- The session `toolset_name` is `ValkyrieFortniteToolset.SessionToolset` (Partially verified (v43.10 editor)).
- Measurements of session operation (v42.40, v43.00. Unverified from v43.10 on): `StartSession` does not respond until completion, so send it on another thread and follow the progress with `GetSessionStatus` / `GetGameState` and the editor log. `session=Connected` appears twice (right after the beacon connects, and when the client joins), so the marker for the client joining is `game=Running` (`StartGame` is unnecessary). `PushChanges(bVerseOnly=true)` pushes in 22-24 seconds and the simulation restarts (`OnBeginSimulation` runs again). `StopGame` often returns `not currently available`, so disconnect with `StopSession`. If no client connects for 5 minutes the server shuts down (this happens when the first download is long). `Print` in the game appears in `LogVerse` of the editor log (`GetClientLogEntries` gives `No client log was found`).
- The inbox approach that drives in-game Verse through MCP, the matter of the live-editing route stopping, and the matter of logs from non-public builds not being visible from the editor are in [McpInboxForRunningSession](McpInboxForRunningSession.md). Quirks of MCP reads and writes (`GetProperties`, `_Override`, dead bindings) are in [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md).

### Judging runtime checks automatically (Partially verified (v43.00 on device))
- **Verse side: output the result as one JSON line**
  - Example: `[J] {"id":"R07","ok":true,"detail":"…","expected_v4300":"…","epoch":…,"clock":…,"sim":…}`
  - Verse on v43.00 has no function that writes JSON. `/UnrealEngine.com/JSON` has only `Parse` and `value.As*`. So build it as a string.
  - Before output, read it back with `Parse[]` → `AsObject[]` → `["id"].AsString[]` to self-check. Escape `"` and `\`. A float interpolation (`{F}`) becomes a JSON number as is.
  - Put into `ok` "whether it equals the observed value of the version checked before". If behavior changes in the next version, ok=false (regression detection). Output `id="DONE"` at the end.
- **Time**
  - `GetSecondsSinceEpoch()` and `SecondsSinceEpochClock.GetSeconds()` return the same value (UTC Unix time).
  - The value does not change within the same transaction. It advances across a Sleep.
  - The difference from the host's `time.time()` is about 0.5 seconds (including log transfer delay). It can be used as a reference when matching host-side logs.
- **Host side**
  - With editor Python, read `GetVerseOutput` to the end (`cursor` / `runId`, `bHasMore`) → `json.loads` the `[J]` lines → tally one run up to the last DONE → write JSON and Markdown reports.
  - Make the tally a script of your own (a form where calling `run()` returns `failed`).
- **Live editing (things changed in the editor during a session)** (Partially verified (v43.00 on device; measured from writing through MCP until the receiver's Print appeared in `GetVerseOutput`))

  | What was changed (MCP) | Does it arrive without re-sending | MCP → until Print is visible |
  |---|---|---|
  | `@editable` of a component (int / float / logic / enum / string / vector3 / `[]int` / `?entity`; even if not `var`) (`SetComponentProperty` in v43.x. In v44.00 `ObjectToolset.SetProperties` appears to be the equivalent, but how it arrives is unverified) | **Arrives** | 0.085-0.16 s |
  | String `@editable` (length) | Arrives. Contents and length unchanged | 100 chars 0.08 / 10k 0.16 / 100k 0.52 / 1M 10.2 s |
  | Entity position and scale (`SetEntityTransform`) | Arrives. **Matches as a double** (up to 2^52+1, 1+2^-52, 9.2e18) | 0.10-0.16 s |
  | Entity rotation | Arrives (off by about 1e-14 to 1e-12 degrees; not suitable for carrying numbers) | Same |
  | mesh Visible / Collidable / Enabled, removing an existing component | Arrives | 0.09-0.32 s |
  | Adding / deleting entities, changing parents, adding components (including Verse components) | **Does not arrive.** Needs `PushChanges(bVerseOnly=false)` (about 90 s) | - |
  | Changes to Verse code | `PushChanges(bVerseOnly=true)` (new code runs in about 28 s. Values changed by live editing remain. The editor shows a leaked objects warning) | - |

  - If you keep writing quickly, intermediate values are skipped, but the last value always arrives (the server runs 30 frames per second → about 30 times per second).
  - **A route for sending commands from MCP to the game in a session**: write "a queue of commands that have no reply yet" as JSON into a string `@editable` (an inbox), and the receiving Verse processes them and Prints the reply. One at a time the round trip averages 0.12 s (about 7 items per second); written in bulk, 300 items take 0.55 s and 1000 items 2.8 s (0 errors). A binary approach (scale 0/1 of N children) also arrives but is orders of magnitude slower than strings (about 74 bit/s).
  - Write the receiver so that it does not stop on a runtime error (turning a large float into an int with `Floor[]` does not fail but stops OnSimulate with the runtime error `ErrRuntime_IntegerBoundsExceeded`. Check the range first).
  - An earlier observation was that "the `@editable` value does not arrive (only the editor side changes)". On another occasion on the same v43.00 it arrived. The condition for the difference is unverified (the procedure and component type when it did not arrive).
  - Work such as tuning positions, trying values and sending commands can be run with live editing. Only adding entities or components and changing Verse require PushChanges.
- **Flow**
  1. `StartSession`
  2. Wait for `LoadingNewContent` completion in the log
  3. Wait a few seconds for DONE to appear
  4. Run the tally script
  5. Look at `failed`

### Minimal client (JSON-RPC over HTTP)
- The entry-point tools are `list_toolsets` / `describe_toolsets` (an array of names and `include_schemas`) / `describe_tools` / `call_tool` (Partially verified (v44.00 MCP run)). The v43.x `describe_toolset` (singular) does not exist in v44.00 ([ToolsetRegistrySchemaSnapshot](ToolsetRegistrySchemaSnapshot.md)).
- Attach the `Mcp-Session-Id` from the `initialize` response header to later requests. `Accept: application/json, text/event-stream`.
- Call a toolset's tools by wrapping `{toolset_name, tool_name, arguments}` in `name:"call_tool"` of `tools/call`.
- Pass `toolset_name` as the full registered name (v44.00 examples: `EntityEditor.SceneGraphEditorSubsystem`, `EditorToolset.ObjectToolset`, `SolarisEditor.VerseSourceEditorSubsystem`, `ValkyrieFortniteToolset.SessionToolset`). For abbreviations in the text, confirm the full name with `list_toolsets` or the schema record.
- `tool_name` is the short name only (`CreateMaterial`, `BuildAll`). Passing a joined name (`EditorToolset.MaterialToolset.CreateMaterial`, `MaterialToolset.CreateMaterial`, `VerseToolset.BuildAll`) as `tool_name` gave `Tool '…' not found`. The key name must also be `toolset_name`; `toolset` did not work. Partially verified (v43.00 editor). The v44.00 `call_tool` could be called in the same form (Partially verified (v44.00 MCP run)).
  ```json
  {"toolset_name": "EditorToolset.MaterialToolset", "tool_name": "CreateMaterial",
   "arguments": {"folderPath": "/<Proj>/<folder>", "assetName": "M_Test"}}
  ```
- The argument of the tool that takes Python (`PythonScriptingTools.execute_python`) is `{"script": {"language": "Python", "content": "…"}}`. The key `code` fails. In v44.00 the value of the last expression goes into the result, and `print` goes to the Output Log ([UefnPythonBasics](UefnPythonBasics.md)).
- The result is JSON in `content[].text`, and inside it `{"returnValue": ...}`. The value can itself be a JSON string, so unwrap in two steps. Always look at `isError`.

```python
import json, urllib.request

def call_tool(session_id, n, toolset, tool, args):
    body = {"jsonrpc": "2.0", "id": n, "method": "tools/call",
            "params": {"name": "call_tool", "arguments": {
                "toolset_name": toolset, "tool_name": tool, "arguments": args}}}
    req = urllib.request.Request("http://127.0.0.1:8000/mcp", json.dumps(body).encode(),
        {"Content-Type": "application/json",
         "Accept": "application/json, text/event-stream",
         "Mcp-Session-Id": session_id})
    res = json.loads(urllib.request.urlopen(req).read())["result"]
    if res.get("isError"):
        raise RuntimeError(res)
    v = json.loads(res["content"][0]["text"]).get("returnValue")
    return json.loads(v) if isinstance(v, str) and v[:1] in "[{" else v
```

### Call safety rules
1. **Call serially.** No parallel calls.
2. **Always check the return value** (`isError`, `returnValue` false / empty).
3. **Set aside a backup before destructive operations**: `VerseSourceEditorSubsystem.WriteFile / Replace / Delete / Move`, `SceneGraphEditorSubsystem.DeleteEntity / RemoveComponent / ReplaceEntity / ApplyPrefabEdits` and `AssetToolset.Delete` have no Undo guarantee. `ValkyrieProjectManager.CloseProject` closes without saving unsaved changes (description) → commit to revision control before working, or back up the target.
4. **A timeout is not necessarily a failure**: StartSession / PushChanges / StopGame keep processing even after returning "Request timed out". Query the state before moving on.
5. **When it hangs**, suspect that a build, level load, session update or modal dialog is in progress. While a dialog (check-out confirmation, delete confirmation) is showing, the whole MCP does not respond. Wait, or have a human close the dialog, and then retry.
6. **Read back after writing** ([McpWriteVerification](McpWriteVerification.md)).
7. **How to recognize and close a stop caused by a dialog** (Partially verified (v43.00 editor)): enumerating the visible windows of the editor process by title shows the modal dialog as a title (for example "an asset that cannot be edited") (`EnumWindows` / `GetWindowText` from PowerShell). The cause shows at the end of the editor log (`SourceControl: Error: … is checked out` and `Undo …`). With the user's permission, sending `WM_CLOSE` (`PostMessage(h, 0x0010, 0, 0)`) to that window closes it and MCP returns (treated as cancel. The cancelled changes do not come back). A desktop-automation tool may not find the editor by app name, so keep the Win32 way of closing it on hand.
   - **When MCP suddenly times out and then becomes unavailable, suspect a dialog first** (Partially verified (v43.00-v43.10 editor)). Examples: "an asset that cannot be edited" (not synced to the latest revision), a validation failure, and "Verse build errors" at startup (MCP does not connect while it is open. Ask a human to press "Rebuild and validate"). Make a table of the dialog's text and the work done so far (such as components that were removed and not yet attached), send it to a human, and resume after they close it. Editor buttons sometimes did not respond to background clicks (sending messages to the window), and real cursor operation was needed.
   - **A human closes it**: AI closes a dialog (sending `WM_CLOSE` and so on) only when the user has allowed it. If not allowed, tell a human with the dialog title and the cause at the end of the log attached, and have them close it (the same when MCP stopped on the runtime-error dialog "An unrecoverable Verse runtime error occurred!").

## Anti-patterns
- Throwing several tools in parallel.
- Treating a timeout of StartSession and the like as a failure and calling the same operation again and again.
- Calling MCP's HTTP synchronously from in-UEFN Python (main thread) → deadlock ([PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)). If you call other tools from inside `execute_python`, await `call_tool` (v44.00 description. On v43.x it was confirmed that awaiting `toolset_registry.execute_tool` does not deadlock).
- Tallying logs that appeared after a PushChanges failure during a match as results of the new code.
- Injecting instructions like "prefer the C++/UObject style" from an external plugin into a UEFN project as they are.

## Related
- [McpCapabilityMatrix](McpCapabilityMatrix.md)
- [McpEntityAndActorQuirks](McpEntityAndActorQuirks.md)
- [McpInboxForRunningSession](McpInboxForRunningSession.md)
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)
- [PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)
- [McpWriteVerification](McpWriteVerification.md)
