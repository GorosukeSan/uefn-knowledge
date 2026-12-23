# Give each player their own cooldown on a button

> Summary: For rules like "one heal per player every 10 seconds", where only the person who pressed has to wait.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
With a single cooldown variable, everyone has to wait whenever one person uses the object. The wait has to be stored per player, and dropped when that player leaves.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Put it on the same entity as an interactable_component. Keeps a wait time per player
cooldown_component := class<final_super>(component):

    @editable
    CooldownSeconds:float = 10.0

    # Only interactions from players whose wait is over arrive here
    GrantedSignal:event(agent) = event(agent){}

    var ReadyTimes:[player]float = map{}
    var Subscriptions:[]cancelable = array{}

    # Receivers only get something they can wait on
    GrantedEvent<public>():listenable(agent) =
        GrantedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[interactable_component]):
            set Subscriptions += array{Interactable.SucceededEvent.Subscribe(OnInteracted)}
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions += array{Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set ReadyTimes = map{}
        (super:)OnEndSimulation()

    OnInteracted(Agent:agent):void =
        if (Player := player[Agent]):
            Now := GetSimulationElapsedTime()
            if (ReadyTime := ReadyTimes[Player], Now < ReadyTime):
                Print("{ReadyTime - Now} seconds left")
            else:
                if (set ReadyTimes[Player] = Now + CooldownSeconds):
                    GrantedSignal.Signal(Agent)

    OnPlayerRemoved(Player:player):void =
        var Kept:[player]float = map{}
        for (Key -> Value : ReadyTimes, Key <> Player):
            if (set Kept[Key] = Value) {}
        set ReadyTimes = Kept
```

### How it flows
1. At the start, subscribe to the successful interaction of the interactable_component on the same entity, and to player removal.
2. On each success, `OnInteracted` compares the current time with the time that player may next use it.
3. If it is too early, the remaining seconds are logged; otherwise the next time is written and `GrantedEvent` is signaled.
4. `OnPlayerRemoved` drops the record of a player who left.

This component only decides "may you use it now". What happens next belongs to whoever receives `GrantedEvent`, because the waiting rule is the same for a heal and for a chest.

### Explanation
#### Key the wait by player
```verse
# fragment
    var ReadyTimes:[player]float = map{}
```
With a single variable, one use makes everyone wait. Keyed by `player`, each person has their own record, and it survives a respawn, so getting eliminated does not clear the wait.

The event passes an `agent`, though, which includes NPCs. `player[Agent]` is a failable cast, so it is taken in an `if` and anything that is not a player stops there.

#### Store a time instead of running a timer
Spawning one timer per player means one thing per player to stop on leave and on shutdown. With a stored time nothing runs while someone waits, and the remaining seconds are a subtraction.

If something must happen the moment the wait ends, such as lighting up an indicator, comparing times is not enough and you need a task that waits.

#### Single out "has a record and is still early"
```verse
# fragment
            if (ReadyTime := ReadyTimes[Player], Now < ReadyTime):
                Print("{ReadyTime - Now} seconds left")
            else:
```
`ReadyTimes[Player]` fails for someone who has never used it. "No record" and "wait is over" both mean the player may use it, so the two checks sit in one `if` and both fall into the same `else`. Splitting them would need the granting code twice.

Writing the "allowed" case first would require an `or` for the missing record. Making the condition describe the refusal reads more directly.

#### Signal only after the record is written
```verse
# fragment
                if (set ReadyTimes[Player] = Now + CooldownSeconds):
                    GrantedSignal.Signal(Agent)
```
A map `set` can only appear in a failure context, hence the `if` ([map](../../verse-language/map.md)).

The record comes first, then the notification. By the time the receiver runs, the wait has already started. Signaling first would let a receiver that leads back here slip past the wait.

#### Keep the player check in the outer if
Merged into `if (Player := player[Agent], ReadyTime := ReadyTimes[Player], Now < ReadyTime):`, anything that is not a player would also go to `else`, the "allowed" side. A `Player` bound in the condition is not visible in `else` either, so the record could not be written (V3506). Two levels keep that `else` for players whose wait is over.

#### Remove a leaver by rebuilding what remains
```verse
# fragment
        for (Key -> Value : ReadyTimes, Key <> Player):
            if (set Kept[Key] = Value) {}
```
The leaver is skipped by the `for` condition. Nothing has to be done for a skipped entry, so there is no need for an `if` in the body: the condition only selects, and the body writes to the map.

Leaving the record would not change behavior, but on an island with a lot of traffic unused entries would keep piling up.

#### Cancel subscriptions, and remember that events are not stored
Both `cancelable` values are collected in an array and cancelled in `OnEndSimulation` ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)). `GrantedEvent` is exposed as a `listenable`, so receivers cannot signal it themselves. A signal is not queued, so it is lost if the receiver is not awaiting at that moment ([events and tasks](../01_VerseLanguage/EventAndTaskSemantics.md)).

### How to place it
1. Add a basic_interactable_component to the entity that gets used.
2. Add cooldown_component to the same entity and set CooldownSeconds.
3. Put the actual effect (healing etc.) in another component that receives GrantedEvent.

### Variations
#### Connect a real effect
```verse
# fragment: the receiving side (another component on the same entity)
    OnSimulate<override>()<suspends>:void =
        if (Cooldown := Entity.GetComponent[cooldown_component]):
            loop:
                Agent := Cooldown.GrantedEvent().Await()
                Print("give the reward")
```
Keeping the wait and the effect apart lets you reuse cooldown_component for chests, heals and so on. If this loop sleeps, it misses players who arrive meanwhile, so move slow effects to another function and spawn it.

#### One cooldown for everyone
```verse
# fragment: one wait time shared by everyone
    var ReadyTime:float = 0.0

    OnInteracted(Agent:agent):void =
        Now := GetSimulationElapsedTime()
        if (Now >= ReadyTime):
            set ReadyTime = Now + CooldownSeconds
            GrantedSignal.Signal(Agent)
```
For things like a cannon, where nobody can use it for a while after someone did. The per-player map and the leave handling are no longer needed.

#### Without code
basic_interactable_component has a CooldownPerAgent field. If you only need the wait, set its Duration. See [interactable_cooldown_per_agent](../../verse-api/Verse/interactable_cooldown_per_agent/README.md).

## Anti-patterns
- Expecting the message on screen: this sample only writes the remaining seconds to the log.
- Using it for "once a day" limits. The time is seconds since the simulation started (GetSimulationElapsedTime), so it resets with the island.

Verification: the sample is type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
- [interactable_component](../../verse-api/Verse/interactable_component/README.md)
- [Subscriptions and cancelables](../02_SceneGraphDesign/SubscriptionAndCancelables.md)
