# Respawn where you got to (checkpoints)

> Summary: For obstacle courses where an eliminated player should restart from the furthest section reached. Touching an earlier section does not move the respawn point back.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

Each section has a trigger to step on and a checkpoint device. If players could overwrite their respawn point just by walking back, they would restart closer to the beginning after a wrong turn.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# Settings for one section
checkpoint_stage := class<concrete>:
    @editable
    Trigger:trigger_device = trigger_device{}

    @editable
    Checkpoint:player_checkpoint_device = player_checkpoint_device{}

# Tells the main device which section was touched
stage_listener := class:
    Owner:checkpoint_respawn_device
    Index:int

    OnTriggered(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?, Player := player[Agent]):
            Owner.Reach(Player, Index)

checkpoint_respawn_device := class(creative_device):
    # List these in course order
    @editable
    Stages:[]checkpoint_stage = array{}

    # Per player: index of the furthest section reached
    var Progress:[player]int = map{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        for (Index -> Stage : Stages):
            Listener := stage_listener{Owner := Self, Index := Index}
            set Subscriptions += array{Stage.Trigger.TriggeredEvent.Subscribe(Listener.OnTriggered)}
        set Subscriptions += array{GetPlayspace().PlayerRemovedEvent().Subscribe(Forget)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Reach(Player:player, Index:int):void =
        Best := Progress[Player] or -1
        # Touching an earlier section again does not move the respawn point back
        if (Index > Best, Stage := Stages[Index], set Progress[Player] = Index):
            Stage.Checkpoint.Register(Player)
            Print("checkpoint {Index + 1}")

    Forget(Player:player):void =
        var Kept:[player]int = map{}
        for (Key -> Value : Progress, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Progress = Kept
```

### How it flows
1. At the start, each section's trigger is subscribed through a `stage_listener` that carries the section number.
2. On touch, the `agent` is cast to `player` and passed to `Reach`.
3. `Reach` records the number only when the section is further than before, then calls `Register`.
4. `Forget` drops the record of a player who leaves.

Finding out which trigger fired is wiring; deciding whether the player advanced is a course rule. Keeping them apart means a change to the ordering rule touches only `Reach`.

### Explanation
#### Let a listener carry the section number
```verse
# fragment
stage_listener := class:
    Owner:checkpoint_respawn_device
    Index:int
```
`TriggeredEvent` hands the handler only a `?agent`, not the trigger it came from. So one small object is created per section, holding its number, and its method is what gets subscribed. You do not write a handler per section; adding an element to `Stages` extends the course.

The returned `cancelable` values are kept in an array and cancelled in `OnEnd` ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

#### Treat "not registered" as -1
`Best := Progress[Player] or -1` supplies -1 when the map has no entry. The first section is number 0, so a first-time player passes the same "further than before" comparison and needs no separate branch ([or](../../verse-language/or.md)).

#### Compare, look up and record in one if
```verse
# fragment
        if (Index > Best, Stage := Stages[Index], set Progress[Player] = Index):
            Stage.Checkpoint.Register(Player)
```
Whichever of the three fails, the answer is the same: do nothing. That is why they sit in one condition instead of three nested blocks. Conditions run left to right, so walking back over an old trigger stops at the comparison and never reaches the write. The `set` comes last, so the number cannot advance when the section lookup fails. If you later add a condition after it and that one fails, the `set` is rolled back ([if](../../verse-language/if.md)).

`Register` cannot join the list. A function with no effect specifier cannot be rolled back, so it may not be called in a failure context. Checking and committing belong in the condition; driving the device belongs in the body.

#### Remove a player by rebuilding the map
```verse
# fragment
        var Kept:[player]int = map{}
        for (Key -> Value : Progress, Key <> Player):
            if (set Kept[Key] = Value) {}
        set Progress = Kept
```
The map available here has no way to delete a single key, so the entries to keep are copied into a new map that replaces the old one ([map](../../verse-language/map.md)).

`Key <> Player` is a filter in the `for` because there is nothing to do for the entry it rejects. Writing to a map can fail, so it is wrapped in an `if` in the body: the filter only selects, the body does the writing.

#### Key by the person
The record is keyed by `player`, not by character. Respawning gives a new character entity while the `player` stays the same, so the count continues after elimination ([PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)). Nothing is saved; progress lasts for the session only.

### How to place it

1. Place this creative_device in the level.
2. For each section, place a trigger_device and a player_checkpoint_device where players should respawn.
3. Add one element per section to `Stages` and set `Trigger` and `Checkpoint` in course order.
4. If the checkpoint device itself registers players on touch, the order check is bypassed. Turn that off in the editor or place it where it cannot be stepped on.

### Variations

#### Move the point back when the player goes back

Change `Index > Best` to `Index <> Best` so the last touched section wins.

```verse
# fragment
if (Index <> Best, Stage := Stages[Index], set Progress[Player] = Index):
    Stage.Checkpoint.Register(Player)
```

#### Require sections in order

Accept only the next number, so a shortcut to a later section is not registered.

```verse
# fragment
if (Index = Best + 1, Stage := Stages[Index], set Progress[Player] = Index):
    Stage.Checkpoint.Register(Player)
```

#### Return on falling without elimination

Use [FallReset](FallReset.md), which moves the player before they are eliminated.

## Anti-patterns

- Depending on the device settings, `Register` can clear the inventory. Check this on islands where players carry items.
- Registering the same player twice can list them twice in `GetRegisteredAgents`, so do not use it to count players.
- `Register` is ignored while the device is disabled ([Register](../../verse-api/Fortnite/player_checkpoint_device/Register.md)).

Verification: the sample is type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
[Register](../../verse-api/Fortnite/player_checkpoint_device/Register.md) / [FallReset](FallReset.md) / [TeleportGate](TeleportGate.md)
