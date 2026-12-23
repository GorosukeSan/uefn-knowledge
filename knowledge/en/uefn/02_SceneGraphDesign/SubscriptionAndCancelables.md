# Managing subscriptions and cancelables (split by lifetime)

> Summary: Manage the cancelable returned by Subscribe in three groups, "simulation lifetime", "round lifetime" and "per player", and use an interface to tie "subscribe and register" together at the type level. This prevents double subscription across rounds and subscriptions left behind by players who left.
> Applies to: UEFN v43.00 | Confidence: Unverified (a design pattern; API signatures were checked against the declarations in the v43.00 digest)

## Problem / Background
- Discarding the return value (a cancelable) of a round subscription still builds. Each re-subscription leaves the previous one alive, so across rounds the round start/end handlers can be called twice.
- When you want to remove only the subscription of one player who left midway, a mechanism that cancels everything together is not enough.
- A subscription order that misses mid-game joiners (subscribing only to PlayerAdded and not handling existing players).

## Solution

### 1. Tie subscription and cancelable registration together with an interface
Do not take the registration target as an argument; keep it on the interface side so "forgetting to register" cannot be written.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Game }

# round_handler, cancelable_holder and round_subscriber are our own interfaces (not official types; round_handler is also explained in step 5)
round_handler<public> := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundStarted<public>()<suspends>:void
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()

cancelable_holder<public> := interface:
    AddCancelables<public>(C:[]cancelable):void
    ClearCancelables<public>():void

round_subscriber<public> := interface(round_handler, cancelable_holder):

# The extension function BindRounds is our own (not an official API). The official ones are GetFortRoundManager[] and SubscribeRoundStarted / SubscribeRoundEnded
(Entity:entity).BindRounds<public>(Target:round_subscriber):void =
    if (Manager := Entity.GetFortRoundManager[]):
        Started := Manager.SubscribeRoundStarted(Target.OnRoundStarted)
        Ended := Manager.SubscribeRoundEnded(Target.OnRoundEnded)
        Target.AddCancelables(array{Started, Ended})

# Caller: subscribe in OnBeginSimulation and cancel everything in OnEndSimulation
round_feature_component<public> := class<final_super>(component, round_subscriber):
    var Cancelables:[]cancelable = array{}

    AddCancelables<override>(C:[]cancelable):void =
        set Cancelables += C

    ClearCancelables<override>():void =
        for (X : Cancelables):
            X.Cancel()
        set Cancelables = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Entity.BindRounds(Self)

    OnEndSimulation<override>():void =
        ClearCancelables()
        (super:)OnEndSimulation()

    OnRoundStarted<override>()<suspends>:void =
        Sleep(1.0)
```
(type-checked, v44.00)
- `round_handler` is the interface in step 5 below (`OnRoundStarted<suspends>` / `OnRoundEnded`). The signatures in the v43 digest are `SubscribeRoundStarted(Callback:type{_()<suspends>:void}):cancelable` and `SubscribeRoundEnded(Callback:type{_():void}):cancelable`.
- If you subscribe with `SubscribeRoundStarted` during a round, the callback is called immediately, and it is cancelled when the round ends (digest v44.00 description). A component created mid-game need not check whether the round has started.
- Scene Graph components run `OnBeginSimulation` / `OnSimulate` even in the edit session before the game starts. Put in-game-only work (such as showing UI) on the `OnRoundStarted` side (official docs; not checked in a live session).
- How to bundle cancelables (`cancelable_set` and so on) and how to reset round state overlap with [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md). This page is about how to split lifetimes (steps 2 and 3) and enforcing round subscriptions through types.

### 2. Split by lifetime
| Group | Period | When to clear |
|---|---|---|
| Simulation lifetime | OnBeginSimulation to OnEndSimulation | OnEndSimulation |
| Round lifetime (things re-subscribed every round, such as a device's TriggeredEvent) | Round start to round end | **Always Clear at the top of round start, then subscribe**; also Clear at round end |
| Per player (input and so on) | While that player is in the game | On leave (step 3 below) |

### 3. Per player: register together with a trigger for disposal (a Tracking function)
```verse
# fragment
# "Cancel when this suspends function returns"
AddDisposableCancelable(Agent:agent, Tracking:type{_(:agent)<suspends>:void}, C:cancelable):void =
    spawn{ DisposeLater(Agent, Tracking, C) }
DisposeLater(Agent:agent, Tracking:type{_(:agent)<suspends>:void}, C:cancelable)<suspends>:void =
    Tracking(Agent)
    C.Cancel()
```
- Tracking is a function that waits for a per-player "leave" event. Signal that event on leave and in OnEndSimulation to cancel everything at once.
- Alternative: give the per-player object `Cancelables` and a `DisposedEvent`, and other components write `race: Controller.DisposedEvent.Await() / loop: ...` ([PerPlayerEntityPattern](PerPlayerEntityPattern.md)).

### 4. Subscribe to participation only after handling the existing players
Do not discard the return values (cancelables) of the subscriptions; return them in an array. The caller cancels them to match the lifetime (steps 2 and 3 above).
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }

match_handler<public> := interface:
    OnPlay<public>(P:player):void
    OnLeave<public>(P:player):void

(Playspace:fort_playspace).SubscribeParticipants<public>(Handler:match_handler):[]cancelable =
    for (P : Playspace.GetPlayers()):
        Handler.OnPlay(P)
    Added := Playspace.PlayerAddedEvent().Subscribe(Handler.OnPlay)
    Removed := Playspace.PlayerRemovedEvent().Subscribe(Handler.OnLeave)
    array{Added, Removed}

# Caller: keep them as simulation-lifetime subscriptions and cancel at the end
match_feature_component<public> := class<final_super>(component, match_handler):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = Playspace.SubscribeParticipants(Self)

    OnEndSimulation<override>():void =
        for (S : Subscriptions):
            S.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnPlay<override>(P:player):void = {}
    OnLeave<override>(P:player):void = {}
```
(type-checked, v44.00)

### 5. Give an interface an event with an initial value and a default implementation (mixin)
```verse
# fragment (the same declaration is in the complete sample in step 1)
round_handler<public> := interface:
    RoundEndedEvent<public>:event() = event(){}
    OnRoundStarted<public>()<suspends>:void
    OnRoundEnded<public>():void = RoundEndedEvent.Signal()
```
The implementing side only needs to write `race: AwaitStart() / RoundEndedEvent.Await()` to stop waiting when the round ends.

### 6. Standard initialization steps (for Managers)
1. Bind the round subscriptions in `OnBeginSimulation`.
2. Start the main work in `OnRoundStarted<suspends>` (create round-lifetime subscriptions here).
3. If needed, the join/leave subscriptions (step 4).

## Anti-patterns
- Discarding the return value of `Subscribe(...)`.
- Re-subscribing at round start without a Clear.
- Forgetting that devices return to their initial state at a round boundary, and assuming the previous round's state.

## Related
- [01_VerseLanguage/SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md)
