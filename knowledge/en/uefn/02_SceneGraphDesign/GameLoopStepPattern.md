# The Step pattern for game loops (building phases from direct child entities)

> Summary: Attach a game-loop component to a parent entity and build the loop by giving its direct child entities one each of "phase (Step), failure condition, entrance, HUD, grant, spawner". Progress is driven by a `race` between "main body vs failure vs leaving", and `defer` centralizes cleanup.
> Applies to: UEFN v43.00

## Problem / Background
- Writing every phase in one GameMode-like class means adding or reordering a phase needs a Verse change, and independent games cannot be placed side by side in the same level.
- Writing cleanup for each exit path (clear, failure, leave, session end) leaves gaps.

## Solution

### 1. Structure
The type names below, such as `loop_component`, `entrance_component` and `wait_step_component`, are our own, written as examples for this pattern; they are not official types.
```
GameLoop (loop_component)
├─ Entrance  (entrance_component)     → SendUp a join_event
├─ Hud       (hud_component)          ← receives started/ended/text events
├─ Step_10   (wait_step_component, Order=10)
├─ Step_20   (defeat_step_component, Order=20)
├─ Step_30   (result_step_component, Order=30)
├─ Fail      (fail_on_eliminated_component)
└─ Grant     (grant_item_component)
```
To add or reorder a phase, add a child entity and change `Order`. Independent loops can sit side by side in the same level.

### 2. Run the child entities with an Order one after another by linear search
```verse
# step_base_component is our own base component that has `Order`
FindNextStep(After:?int)<transacts>:?step_base_component =
    var Best:?step_base_component = false
    for:
        Child : Entity.GetEntities()
        Step := Child.GetComponent[step_base_component]
        not Step.Order <= After?
        not Best?.Order <= Step.Order
    do:
        set Best = option{Step}
    Best
```
Use a `?int` that is false to mean "from the beginning". The `not` conditions in the `for` also pass while `After` or `Best` is still empty: the `?` that unwraps it fails, so the whole comparison fails.

### 3. Centralize the ending with race / defer
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

game_started_event<public> := class(scene_event):
    Agent<public>:agent

game_ended_event<public> := class(scene_event){}

# A failure condition (our own interface). It does not return until failure (see step 4)
fail_condition<public> := interface:
    AwaitFail<public>(Loop:game_loop_component)<suspends>:void

game_loop_component<public> := class<final_super>(component):
    var Challenger:?agent = false
    JoinEvent:event(agent) = event(agent){}

    FindFail()<transacts><decides>:fail_condition =
        var Found:?fail_condition = false
        for (C : Entity.GetComponents(), F := fail_condition[C]):
            set Found = option{F}
        Found?

    ShowText(Text:string):void = {}

    RunSteps()<suspends>:void =
        Sleep(1.0)   # run the phases in order (FindNextStep in step 2)

    AwaitChallengerLeft(A:agent)<suspends>:void =
        Sleep(Inf)

    # Handle one at a time (step 5)
    OnSimulate<override>()<suspends>:void =
        loop:
            A := JoinEvent.Await()
            RunGame(A)

    # Caller: called from the entrance
    RequestJoin<public>(A:agent):void =
        if (not Challenger?):
            set Challenger = option{A}
            JoinEvent.Signal(A)

    RunGame(Agent:agent)<suspends>:void =
        Entity.SendDown(game_started_event{Agent := Agent})
        defer:
            ShowText("")
            Entity.SendDown(game_ended_event{})
            set Challenger = false
        AwaitGameEnd(Agent)

    # keep the race in a different function from the defer
    AwaitGameEnd(Agent:agent)<suspends>:void =
        race:
            RunGameBody()
            AwaitChallengerLeft(Agent)

    RunGameBody()<suspends>:void =
        if (Fail := FindFail[]):
            # take the race result (did it fail?) and branch the display on it
            Failed := race:
                block:
                    RunSteps()
                    false
                block:
                    Fail.AwaitFail(Self)
                    true
            if (Failed?):
                ShowText("failed")
            else:
                ShowText("clear")
        else:
            RunSteps()
```
(type-checked, v44.10)

If the `race` is written directly in `RunGame`, the `defer` does not run when the component is removed in a session that does not use the Verse VM (section 4 of [Centralizing cleanup with defer](../01_VerseLanguage/DeferCleanup.md)).

### 4. A failure condition is a suspends method where "returning means failure"
`AwaitFail(Loop)<suspends>` is a contract that does not return until failure. When its prerequisites (character, playspace) cannot be obtained, return `Sleep(Inf)`, meaning "never fails", so the other side of the race wins. If there is no failure condition, omit the race itself.

### 5. A challenger lock, one player at a time
Check `not Challenger?` in OnReceive and call `JoinEvent.Signal(Agent)`, then process sequentially with `loop: A := JoinEvent.Await(); RunGame(A)` in OnSimulate ([Component lifecycle](ComponentLifecycle.md)).

### 6. State between phases is held by the loop; phases read and write through the Loop argument
Hold it as "public read, private write", like `var<private> ClearSeconds<public>:float`, and write through `SetClearSeconds`. A phase uses things such as the Loop's display functions through the Loop passed to `RunStep(Loop)`.

### 7. Cooperate with outside parties that cannot hold references (such as NPCs) through tags
For things that cannot hold an editor reference, such as an NPC's behaviour, the phase component adds a tag to its own entity in OnBeginSimulation, and the NPC side finds the phase by tag and notifies it. Ignore it if the phase is not running ([Loosely coupled discovery with tags and interface casts](TagAndInterfaceDiscovery.md)).

### 8. Direction of events
Child (entrance) → parent (loop) uses SendUp; parent → descendants (HUD, grant, spawner) uses SendDown. The sender does not reference the receiver.

## Anti-patterns
- Writing cleanup at the end of each phase (it is skipped on failure and leave paths).
- A suspends failure condition that returns immediately when its prerequisites cannot be obtained (the race immediately treats it as "failed").

## Related
- [A state machine built from an entity tree](GameSequenceNodeTree.md)
- [Defensive patterns for asynchronous work](ConcurrencyGuards.md)
- [Loosely coupled discovery with tags and interface casts](TagAndInterfaceDiscovery.md)
