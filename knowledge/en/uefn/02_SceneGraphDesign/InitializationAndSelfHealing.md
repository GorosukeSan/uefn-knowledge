# What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs

> Summary: In OnBeginSimulation / OnSimulate, fetch only your own entity and its descendants. Fetch other entities, the parent and the Playspace after the round starts, start calling device functions at round start, and keep "already fetched?" in an option. When a Push or round restart rebuilds the simulation, held references go stale, so remove registrations only your own, at your own end. Recover from missed events with a periodic watchdog.
> Applies to: UEFN v43.12

## Problem / Background
- A component's `OnBeginSimulation` does not wait for siblings or other entities to be ready (step 3 of [Component lifecycle](ComponentLifecycle.md)). Components that look up other entities at initialization, fail, and silently stop appear.
- If a session-lifetime store or a module variable keeps holding components or widgets, then when a Push or round restart rebuilds the simulation, they use references that no longer exist and fail with a NULL error.
- Missed joins and leaves cannot be fully covered.

## Solution

### 1. At initialization, fetch only your own entity and its descendants
- In `OnBeginSimulation` / `OnSimulate`, the only thing you should do is take information from your own entity (and its descendants). Wait for the round-start event before Find-style calls, the parent and the Playspace.
- Start calling device functions at round start. In `OnBeginSimulation` and at the top of `OnSimulate`, right as the game starts, devices are not ready yet. Subscribe with `SubscribeRoundStarted` in `OnSimulate` and call them inside the function you pass. Subscribing to device events is fine at the top of `OnSimulate` (item 0 of [Referencing creative devices from Verse and managing placement](../04_Gameplay_Platform/DeviceReferenceAndLookup.md)).
- Keep "already fetched?" for anything taken from another entity in an option, and check before use. If it is not there yet, fetch again or leave a log line.
- Make this rule a review checklist item, and move the affected components to wait for round start. The general form of waiting is step 4 of [Component lifecycle](ComponentLifecycle.md).

### 2. A shared helper that waits and records failures in a list
- Provide shared helpers: a function that waits until a dependency component is found and logs while it waits (for example, your own `AwaitWorldComponent`), and a function that records a failure in a list (for example, your own `ReportInitFailure`). Add a tool that reads the list through MCP.
- This prevents silent stops, and "0 entries" can be the pass criterion of an end-to-end test.

### 3. References that go stale on rebuild: remove registrations "only your own, at your own end"
- If a session-lifetime store or a module variable holds components or widgets, then when a Push or round restart rebuilds the simulation, it uses vanished references and causes a NULL error. Re-fetch other entities' components every round.
- A blanket fix with a shared guard (a helper that discards on rebuild) can cause a side effect: a registration to an intake is discarded right after it is made, so every event is dropped.
- The way to remove is "remove only your own registration when your own simulation ends, and let the new one overwrite at its start".

### 4. Spawned tasks keep running after their owner is gone
- A common cause of runtime errors is a spawned asynchronous task that keeps touching a component or entity after it was destroyed (shrinking an effect that disappears by lifetime, tracking a target, a redraw loop of a debug display, and so on).
- Countermeasures: (1) after a wait, check `IsInScene` before the per-frame work. (2) If a spawned task touches the component list after an item has been removed, set an end marker in `OnEndSimulation` and `race` the task with a function that waits for the end (for example, your own `AwaitSimulationEnd`). (3) A loop spawned from `OnBeginSimulation` keeps running after the component ends and produces "not valid (pending kill)". Run it from `OnSimulate`.
- A `suspends` that may be interrupted cannot be passed as an argument, so write a small wrapper function. For an entity that enters and leaves the scene, reset the "finished" flag at start.

### 5. Self-heal with a periodic watchdog
- Besides preventing things from happening, add self-repair for when they do. During a round, every 2 seconds compare against the "expected state" and fix it: on the island but unregistered, registered but absent, HUD not shown, re-attaching the input mapping when the character first appears, cleaning up the `[player]` map of players who left, and so on.
- Log every repair as a clue for finding the original miss. Stop it with the round's generation number (serial). For work where a re-Add could disturb input, do it only on a trigger such as the character appearing, not periodically.
- Abnormal drop-outs can be reproduced by movement alone. An example is a player who should be in a zone but got outside it. Add drop-out detection that quickly returns the player to the start point of that zone.

### Sample: a watchdog every two seconds

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }
using { /Fortnite.com/Playspaces }

player_watchdog_component<public> := class<final_super>(component):
    @editable
    IntervalSeconds<public>:float = 2.0

    var Registered<private>:[player]logic = map{}

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(IntervalSeconds)
            Repair()

    # compare with the expected state (everyone present is registered) and fix it
    Repair<private>():void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Present := Playspace.GetPlayers()
            var Next:[player]logic = map{}
            for (Player : Present):
                if (not Registered[Player]):
                    Print("registered a missing player")
                if (set Next[Player] = true) {}
            # players who left are not in Next, so they are dropped here
            set Registered = Next
```
(type-checked, v44.10)

Each repair is logged, which gives you a lead for finding the original miss. Players who left are not copied into the new map, so they are cleaned up.

## Anti-patterns
- Looking up another entity once at initialization and staying silent on failure.
- Continuing to use a session-lifetime store that was recreated by a rebuild.
- Discarding registrations in bulk and deleting new registrations too.
- A spawned loop that touches a component after its owner has ended.

## Related
- [Component lifecycle](ComponentLifecycle.md)
- [Managing subscriptions and cancelables](SubscriptionAndCancelables.md)
- [Defensive patterns for asynchronous work](ConcurrencyGuards.md)
