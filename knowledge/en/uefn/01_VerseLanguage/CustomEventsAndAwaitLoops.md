# Waiting on your own events (Await loops and v43 Subscribe) and bridging from non-suspends handlers

> Summary: From v43.00, your own `event(t)` is also a `listenable(t)` and can be `Subscribe`d (the return value is a `cancelable`). In a component you can still wait with `loop: Event.Await()` inside `OnSimulate`, which needs no cancelable bookkeeping. From places that cannot wait (`OnReceive`, callbacks), only `Signal` and let the waiting side do the work. Expose public events through `MakeProxyListenable` so outsiders cannot `Signal` them.
> Applies to: UEFN v43.00

## Problem / Background
- In the v43.00 digest, `event(t) := class(signalable(t), awaitable(t), listenable(t))`, and the `listenable(t)` inheritance carries `@available{MinUploadedAtFNVersion := 4300}`. `Subscribe(Callback(:t):void)<transacts>:cancelable` was added. Subscribing to `event(int)` / `event()`, calling `Cancel()` on the return value, and assigning an `event(int)` to a `listenable(int)` all compile. At runtime, a function subscribed to an `event(int)` received the value from `Signal(7)`, and the `Signal(8)` after `Cancel()` did not arrive. **Islands uploaded before v43 cannot see it** (what `@available` means → [Gotchas in the behaviour of APIs called from Verse](ApiBehaviorGotchas.md)).
- Up to v42, `event(t)` was only `signalable` + `awaitable`, and `MyEvent.Subscribe(Handler)` gave 3506. Only `listenable`s such as devices could be subscribed to; your own events had to be waited on with an Await loop.
- What v43 added is **Subscribe on `event` itself**, not a separate type to subscribe through.
- `OnReceive` (receiving a scene_event) and event handlers are not `<suspends>`, so they cannot wait in place.

## Solution

### 1. In a component, wait with an Await loop in OnSimulate
It is cancelled automatically when the simulation ends (component removed, session ended), so no cancelable bookkeeping is needed. It remains valid in v43 and later, and is often the easier one to clean up.

#### When you wait only once
Use the return value of `Await()` (the value passed to Signal) directly. Choose this when nothing should proceed until the first one arrives. `AwaitFirstState` in the sample below.

#### When you wait repeatedly (loop)
`Await()` inside a `loop`. Choose this when every arrival gets the same handling. `WatchStates` in the sample below.

#### When you race it against another wait (race)
To stop per round, race it against an end event. The branch that finishes first wins and the loop branch is cancelled. `WatchUntilRoundEnded` in the sample below.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Component that updates its display every time the state changes
state_view_component<public> := class<final_super>(component):
    # Signalled by whoever changes the state (another component, etc.)
    StateChangedEvent<public>:event(int) = event(int){}
    # Signalled by whoever ends the round
    RoundEndedEvent<public>:event() = event(){}

    # Called when the component starts running. Cancelled automatically when the component is removed or the session ends
    OnSimulate<override>()<suspends>:void =
        loop:
            FirstState := AwaitFirstState()   # the return value is the value passed to Signal
            HandleStateChanged(FirstState)
            WatchUntilRoundEnded()            # returns when the round ends, then waits for the next round's first state

    # Wait once: return Await's value as is
    AwaitFirstState()<suspends>:int =
        StateChangedEvent.Await()

    # Wait repeatedly: Await inside a loop. The race outside stops it
    WatchStates()<suspends>:void =
        loop:
            NewState := StateChangedEvent.Await()
            HandleStateChanged(NewState)

    # Race against another wait: the first branch to finish wins and the rest are cancelled
    WatchUntilRoundEnded()<suspends>:void =
        race:
            RoundEndedEvent.Await()
            WatchStates()

    HandleStateChanged(NewState:int):void =
        Print("State: {NewState}")
```
(type-checked, v44.00)

### 2. v43 and later: Subscribe to your own event
- Always keep the returned `cancelable` and `Cancel()` it when done (dropping it leads to double subscription → [Managing the cancelable from Subscribe](SubscriptionLifecycle.md)).
- `Signal` calls subscribed callbacks **synchronously** (as the description of `signalable.Signal` says). Callbacks cannot be `<suspends>`, so work that needs to wait should be spawned from the callback or moved into the Await loop of 1.
- `Subscribe` and `Cancel` are `<transacts>`. Calling them inside a failure context makes them subject to rollback (→ [Atomic updates with transactions](AtomicTransactions.md)).
- If you wrote your own `Subscribe` extension method for `event(t)` up to v42, delete it and use the standard `Subscribe` (which returns a `cancelable`).

#### When you subscribe and keep the cancelable
Choose this when "call a function when it arrives" is enough, or when you receive it somewhere other than a component's wait loop. Subscribe in `OnBeginSimulation` and unsubscribe in `OnEndSimulation`.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

score_board_component<public> := class<final_super>(component):
    # Signalled by whoever changes the score
    ScoreChanged<public>:event(int) = event(int){}
    # Return value of Subscribe. Keep it until you unsubscribe
    var ScoreSubscription<private>:?cancelable = false

    # Subscribe once when the component starts running
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set ScoreSubscription = option{ScoreChanged.Subscribe(OnScoreChanged)}

    # Unsubscribe when it stops (OnSimulate has already been cancelled by now)
    OnEndSimulation<override>():void =
        if (Subscription := ScoreSubscription?):
            Subscription.Cancel()
        set ScoreSubscription = false
        (super:)OnEndSimulation()

    # Called synchronously inside Signal. Cannot be <suspends>
    OnScoreChanged(NewScore:int):void =
        Print("Score: {NewScore}")
```
(type-checked, v44.00)

### 3. Expose public events through `MakeProxyListenable` so they cannot be signalled
- `MakeProxyListenable(L:listenable(payload))<reads><converges>:proxy_listenable(payload)` returns a wrapper that hides the inner listenable. Subscribe / Await are forwarded to the inner one, and the wrapper cannot be cast back to the original `event`, so outsiders cannot `Signal` it. Up to v42 there was no `MakeProxyListenable`, and no standard way to expose an event that cannot be signalled.
- After `Signal(5)` on the original event, the proxy's Await received 5, and a callback subscribed to the proxy also received 5. Right after `Signal(7)`, both a Subscribe through the proxy and a direct Subscribe on the original had received 7 (delivered synchronously within the same Signal). Hiding the original event does not change what receivers see.
- If you read the result right after waking from `Await`, the subscribed function may not have been called yet. In sessions that do not use the Verse VM, the same holds right after leaving a `race` whose `Await` arm won (v44.10). Read Subscribe-side results on the line after the `Signal`.
- The intended pattern is "a private `event` field plus a public `listenable` field". The v43 rule that lets an initializer refer to an earlier `<final>` non-`@editable` field exists mainly for this (→ [Class initialization](ClassInitialization.md)). `MakeProxyListenable` is `<converges>`, so it can be called in an initializer.
- The standard `playable` interface is built the same way: a protected event plus a public listenable (→ [timer and playable](TimerAndPlayable.md), section 4).
- If the receiving parameter is typed `listenable(t)`, both your own events and device events can be passed. If Await is all you need, use `awaitable(t)` (→ [Semantics of event and task](EventAndTaskSemantics.md), section 3).
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

door_component<public> := class<final_super>(component):
    # Only this component can Signal it
    OpenedEventInternal<private><final>:event() = event(){}
    # What outsiders see can only be Awaited / Subscribed
    OpenedEvent<public><final>:listenable() = MakeProxyListenable(OpenedEventInternal)

    # Called by whoever opens the door (switch logic, etc.)
    Open<public>():void =
        OpenedEventInternal.Signal()

# Put on the same entity; reports every time the door opens
door_alarm_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Door := Entity.GetComponent[door_component]):
            loop:
                AwaitOpened(Door.OpenedEvent)
                Print("The door opened")

    # With a listenable() parameter, both your own events and device events can be passed
    AwaitOpened(Opened:listenable())<suspends>:void =
        Opened.Await()
```
(type-checked, v44.00)

### 4. At a non-suspends entry point, only Signal; do the real work on the waiting side
```verse
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Join := join_request_event[SceneEvent], not Busy?):
        JoinEvent.Signal(Join.Agent)
    false                                    # do not consume broadcasts
OnSimulate<override>()<suspends>:void =
    loop:
        Agent := JoinEvent.Await()
        RunGame(Agent)                        # requests arriving meanwhile are naturally ignored
```
This shape also makes "process one at a time, in order" natural. For a one-off long-running job, use `spawn{}` (→ [Invalidating spawned delayed work with a generation number](SpawnGenerationGuard.md)).

### 5. Returning true from OnReceive stops propagation
When `OnReceive` returns `true`, propagation to the next entity in `SendDown` / `SendUp` stops. The remaining components on the same entity still receive it (→ [02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md)). If the first component to receive a global notification (player join/leave, forced move, etc.) returns `true`, entities later in traversal order (those added later tend to come later) never get it.
- Do not return `true` for broadcast-style events. Consume only "when it is about me".
- Do not treat the receive order as fixed.

### 6. Give an interface an event field and a default implementation (mixin)
```verse
has_round_end := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()
```
An implementer only needs `race: AwaitStart() / RoundEndedEvent.Await()` to stop waiting when the round ends.

### 7. What Signal means
- A Signal with nobody awaiting is discarded. A Signal arriving while an Await loop is still processing (before it returns to the next Await) is also lost. The "requests arriving meanwhile are naturally ignored" in 4 relies on this. For notifications you must not miss, record the state first and then Signal.
- A task that starts to `Await` during a `Signal` is not woken by that Signal; it waits for the next one.
- One Signal resumes **all** tasks that were awaiting at that point, in the order they started waiting. If the `RoundEndedEvent` of 1 or the mixin of 6 is shared by several waiters, one Signal stops them all. In v43.00, three tasks awaiting an `event()` all resumed on a single Signal. Details → [Semantics of event and task](EventAndTaskSemantics.md).

### 8. You cannot Signal an `event(tuple(int))` from Verse
- UMG buttons have two `event` types: `event(tuple())` (no arguments) and `event(tuple(int))`. Passing any of `Signal(1)`, `Signal((19))`, `T:tuple(int)=(19)`, `array{19}` or `(19,)` to the latter gives 3509 or a syntax error. Parentheses are just parentheses and a one-element tuple cannot be built (only the UI side can Signal it, when the button is actually pressed).
- Workaround: add a simulation `event(int)` that flows into the same handling, and wait on it together with the real button using `race`. If the UMG side can use `event(int)`, you can Signal it directly.
```verse
SimulatedMenuButtonEvent<public>:event(int) = event(int){}
# Receiver: race: Widget.MenuButtonEvent.Await() / SimulatedMenuButtonEvent.Await() feeding the same handling
```
- A no-argument button's `event` can be signalled directly (the same path as a real click).

## Anti-patterns
- Dropping the cancelable you got from Subscribe in v43.
- Exposing a raw `event` in a public field so outsiders can Signal it (use `MakeProxyListenable`).
- Doing long work synchronously in `OnReceive` / consuming every scene_event with `true` just in case.

## Related
- [Gotchas in the behaviour of APIs called from Verse](ApiBehaviorGotchas.md)
- [Managing the cancelable from Subscribe](SubscriptionLifecycle.md)
- [Atomic updates with transactions](AtomicTransactions.md)
- [Class initialization](ClassInitialization.md)
- [timer and playable](TimerAndPlayable.md)
- [Semantics of event and task](EventAndTaskSemantics.md)
- [02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md)
- [Invalidating spawned delayed work with a generation number](SpawnGenerationGuard.md)
