# Verification without a live session (thought simulation + editor cross-check + log design for on-device runs)

> Summary: A method to find bug candidates before playtesting through a thought simulation that walks the code in call order and a cross-check with the real placement values read from the level through MCP, and to design the logs to collect on a device. Use it when having AI check order-dependent logic such as player join, leave and round transitions.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- A successful build does not prove that the order of in-game events is correct.
- Even reading only the code, behavior changes with how many instances are placed in the level and with which settings.
- Existing Prints cover only failure paths, so the timeline of the normal path cannot be obtained from device logs.

## Solution

### 1. Thought simulation
- Walk the code in function-call order and classify statements into three:
  - Confirmed (stated in the code)
  - Conditional (if the reference or placement succeeded)
  - Needs on-device confirmation (depends on event order or propagation)

### 2. Editor cross-check
- Read the real placement values of the level through MCP (EntityToolset / SceneTools / ObjectTools / CaptureViewport), such as Island Settings, device settings, the number of spots and IDs, and compare them with the assumptions of the code.
- From "number placed × combination in the code", list concrete bug candidates as P1-P3 (example: several spot components each handle the same event for everyone → multiple teleports).
- Do not trust code defaults; measure the values overridden in the level through MCP.
- **Build a placement-contradiction checker** together with the design (Partially verified (v43.00 editor)). Turn placements that "break without any error or warning" in that design into rules, and check them with MCP reads only. Examples: for designs where parent/child has meaning, "a part that is not under the required ancestor (a progress node, the game root)"; for hand-registered designs, "an empty reference, a registration array that points to an entity not in the level, something placed but not registered"; for system-driven designs, "data exists but the system component is missing"; and in common, "a component whose class disappeared" and "two of something that must be unique in the world". An entity's parent/child relation can be read from its refPath (`…LevelEntity.LevelEntity.<parent>.<child>`), so rules that can be decided without reading properties are faster and more reliable. In an experiment with several approaches, a normal placement produced zero detections, and a placement that was deliberately broken had every broken kind detected.

### 3. Designing on-device verification
- State plainly that "a successful build does not prove in-game order", and design the on-device procedure and the logs needed (time, anonymous player number, zone ID, team, count, position).
- If there is no normal-path log, add diagnostic code and then verify.
- For on-device logs, give Print a fixed prefix, read with `SessionToolset.GetVerseOutput` (differences via `cursor` / `runId`), and filter by the prefix (Partially verified (v43.00 on device)). `GetClientLogEntries` can also be filtered with a regular expression on the component name. Nothing can be read while `GetSessionStatus` is Disconnected.
- For questions about order or language specification, bundle a small function per item you want to check into a component that runs them in order automatically at session start and writes them to the log; then the same conditions can be tried any number of times without human operation (the "play session" section of [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)).

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

probe_event := class(scene_event):
    Label:string

# Run ordering questions one by one at session start and log them
order_probe_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        ProbeSendOrder()
        ProbeSpawnOrder()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Probe := probe_event[SceneEvent]):
            Print("[order_probe] received {Probe.Label}")
        false

    # Is SendDown received before or after the next line?
    ProbeSendOrder():void =
        Print("[order_probe] before send")
        Entity.SendDown(probe_event{Label := "send"})
        Print("[order_probe] after send")

    # Does a spawned body start before the next line?
    ProbeSpawnOrder():void =
        Print("[order_probe] before spawn")
        spawn{ SpawnedBody() }
        Print("[order_probe] after spawn")

    SpawnedBody()<suspends>:void =
        Print("[order_probe] in spawn")
```

One small function per question, run in order at session start. The order of the log lines is the answer, so no one has to play. To add a question, add one line to `OnSimulate`.

## Anti-patterns
- Concluding "it works correctly" just from reading the code.
- Thinking about order on the assumption of one instance without checking how many are placed in the level.
- Operating a design that gives meaning through parent/child or registration without placement checks (a misplacement silently becomes "does not work").

## Related
- [McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)
