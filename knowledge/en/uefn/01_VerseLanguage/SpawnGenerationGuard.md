# Invalidating spawned delayed work with a generation number

> Summary: Spawned delayed work such as "close after N seconds" or "freeze on landing" can break the new state if the state changes while it waits (re-show, leave then rejoin): the stale work damages it. Advance a generation number on every start, and on wake-up run only if it still matches. No mechanism to cancel a spawn is needed.
> Applies to: UEFN v43.00 | Confidence: Verified (v43.00)

## Problem / Background
- It is hard to keep a cancel handle for `spawn{}`. In a Show → Hide → Show sequence, the first Show's "close after 3 seconds" closes the second display.
- Old work operating on a new user between leave and rejoin, and a restore in progress being processed twice when the next join/leave arrives, happened repeatedly in real projects.
- Event handlers and `OnReceive` are not `<suspends>` and cannot wait, so long-running work has to be spawned.

## Solution

### 1. The generation number (Serial) pattern
Uses: auto-close, grace periods, applying only the last one (debouncing consecutive requests), stopping a follow loop, deleting on expiry, interrupting a restore.

#### When you keep only one
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Counts "invulnerable for 3 seconds after the last hit"
grace_timer<public> := class:                    # a var cannot be placed directly in a module (3502), so hold it in a class
    GraceSeconds<public>:float = 3.0
    var Serial<private>:int = 0
    var GraceActive<private>:logic = false

    # Callable from an immediate context. An older waiting task does nothing when it wakes, because Serial differs
    StartGrace<public>():void =
        set Serial += 1
        set GraceActive = true
        spawn{EndGraceLater(Serial)}

    IsInGrace<public>()<transacts><decides>:void =
        GraceActive?

    EndGraceLater(MySerial:int)<suspends>:void =
        Sleep(GraceSeconds)
        if (MySerial = Serial):          # if a newer request came in while waiting, do nothing
            set GraceActive = false

# Example caller: used from damage handling
damage_guard_component<public> := class<final_super>(component):
    Grace<private>:grace_timer = grace_timer{}

    # Called by whoever deals damage. If it returns false, cancel the damage
    TryAcceptDamage<public>():logic =
        if (Grace.IsInGrace[]):
            false
        else:
            Grace.StartGrace()
            true
```
(type-checked, v44.00)

#### When you keep one per player
Keep the generation number in a `[player]` map. The generation number and the state are added and removed together, so bundle them into one struct.
```verse
using { /Verse.org/Simulation }

# The generation number and the state change together, so bundle them into one struct
grace_entry<public> := struct:
    Serial<public>:int = 0
    Active<public>:logic = false

player_grace_timer<public> := class:
    GraceSeconds<public>:float = 3.0
    var Entries<private>:[player]grace_entry = map{}

    StartGrace<public>(Player:player):void =
        NewSerial := (if (Entry := Entries[Player]) then Entry.Serial else 0) + 1
        if (set Entries[Player] = grace_entry{Serial := NewSerial, Active := true}) {}
        spawn{EndGraceLater(Player, NewSerial)}

    IsInGrace<public>(Player:player)<transacts><decides>:void =
        Entries[Player].Active?

    EndGraceLater(Player:player, MySerial:int)<suspends>:void =
        Sleep(GraceSeconds)
        # End it only if that player's generation has not changed
        if (Entry := Entries[Player], Entry.Serial = MySerial):
            if (set Entries[Player] = grace_entry{Serial := MySerial, Active := false}) {}
```
(type-checked, v44.00)
- The caller works the same as when you keep only one: check with `Grace.IsInGrace[Player]`, then call `Grace.StartGrace(Player)`.

### 2. Decide by instance identity
Put per-player state in one `<unique>` class, and check whether the instance received at spawn time is the same (`=`) as the current instance. Combining several per-player maps into one class and cleaning up together with `Dispose` reduces omissions.

### 3. Spawning from a non-suspends handler: re-entry flag + defer
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

effect_button_device<public> := class(creative_device):
    @editable
    Button<public>:button_device = button_device{}

    var Busy<private>:logic = false
    var Subscription<private>:?cancelable = false

    OnBegin<override>()<suspends>:void =
        set Subscription = option{Button.InteractedWithEvent.Subscribe(OnTriggered)}

    OnEnd<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        set Subscription = false

    # A Subscribe callback is not <suspends>, so spawn the work that waits
    OnTriggered(Agent:agent):void =
        if (not Busy?):
            spawn{RunEffect(Agent)}    # the spawned body runs synchronously up to its first wait, so Busy is set before returning (4)

    RunEffect(Agent:agent)<suspends>:void =
        set Busy = true
        defer:
            set Busy = false             # restored on whichever path it exits (when called as a race branch, see DeferCleanup, section 4)
        PlayEffect(Agent)

    PlayEffect(Agent:agent)<suspends>:void =
        Sleep(2.0)
```
(type-checked, v44.00)
For an API that does not return until the screen closes, such as `BuyOffer`, also spawn per selection and refuse new ones while the same player is being processed.

### 4. When spawn runs: synchronous up to the first wait, do not depend on ordering after that
- The body of a spawn runs **in place** up to its first suspension point (`Sleep`, `Await`, waiting on a suspends function) and then returns to the caller (Official docs). Verified (v43.00): the execution order was "inside the spawn (before suspending) → the caller → inside the spawn (after Sleep)". Work that does not wait shows its result right after the spawn; work that waits does not.
- When a spawned task seems to "run later than the caller (other receivers of the same notification process first)", it is probably the part after the spawned task's first wait, or the processing order of the notification's receivers.
- Put order-sensitive checks such as "is this the first time" inside the called function, not on the spawning side. Avoid code that depends on a value right after a spawn: adding a single wait to the spawned body breaks it.
- To return a result from spawned work, pass a small class with one `var` (a result box) as an argument and `set` it in the spawned body. A class is a reference type, so the caller sees it (a struct would not be visible).

### 5. Additional notes from the official documentation
- (Official docs) The body of a spawn must be a call to a `<suspends>` function. Spawning a `<decides>` function directly gives 3511 and 3538. Handle failure inside a suspends wrapper.
- (Official docs) You cannot write `return` inside a spawn (3551).
- For `Err()` inside a spawned task, the official docs say only the task ends, while the v43 digest says it stops the Verse runtime (Disputed → [OutcomeTypes](OutcomeTypes.md), section 5). Do not exit with `Err` thinking only the task stops.
- Do not assume that waiting spawned tasks or defers still run after a runtime error (such as overflow) occurs (Unverified).
- User code cannot directly cancel a spawned task. In v43.00 `task.Cancel` is `<epic_internal>` and calling it gives 3593 (Build-verified (v43.00)). Cancel with a generation number, or by racing against a stop event inside the spawned body (→ [RaceSyncBranch](RaceSyncBranch.md)).

### 6. Spawned tasks keep running even after their owner is gone (Partially verified (v43.00–v43.12))
- A common cause of runtime errors: spawned asynchronous work keeps running after a component or entity is destroyed and touches the destroyed object (shrinking an effect that disappears at end of life, tracking a flight, a redraw loop for a debug screen, etc.). Give it a check, tied to the component's own end (inside `OnSimulate`, `IsInScene`), that stops it.
- A `suspends` that may be interrupted cannot be passed as an argument, so wrap it in a small wrapper method. For entities that enter and leave the scene, reset the "finished" flag at start.

### 7. Beyond preventing "it does not happen", self-repair "after it happened" with periodic watching (Partially verified (v43.00–v43.12; build and in-session behaviour checks only))
- Missed joins and leaves cannot be covered exhaustively. During a round, every 2 s or so, compare against the "expected state" and repair: on the island but not registered, registered but absent, HUD not shown, re-applying input settings when a character reappears, cleaning up the `[player]` map for players who left. Log each repair as a clue for finding the original omission. Stop it with the round's generation number (1).

## Anti-patterns
- Spawned delayed work that does not check on wake-up whether "it is still my turn".
- Resetting the re-entry flag by hand (it is forgotten on exceptional paths; use defer).

## Related
- [OutcomeTypes](OutcomeTypes.md)
- [RaceSyncBranch](RaceSyncBranch.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
