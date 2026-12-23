# Run faster only while inside an area

> Summary: For boost floors or mud, where running speed changes only while the player is inside the area.
> Applies to: UEFN v44.10

## Problem / Background

If you restore a fixed value on exit (550, for example), any speed set by another mechanic is lost.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# Original speed and where to restore it
speed_record := struct:
    Locomotion:fort_locomotion_component
    RunSpeed:float

# Add to the same entity as the area mesh
speed_zone_component<public> := class<final_super>(component):
    # Multiplier for running speed
    @editable
    SpeedMultiplier:float = 1.5

    # One record per body (character entity). Respawning gives a new body
    var Records:[entity]speed_record = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        # Restore speeds even if removed while players are inside
        for (Body -> Record : Records, Body.IsInScene[]):
            Record.Locomotion.SetRunSpeed(Record.RunSpeed)
        set Records = map{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if:
            Locomotion := Other.GetComponent[fort_locomotion_component]
            not Records[Other]
        then:
            Record := speed_record{Locomotion := Locomotion, RunSpeed := Locomotion.RunSpeed}
            if (set Records[Other] = Record):
                Locomotion.SetRunSpeed(Record.RunSpeed * SpeedMultiplier)

    OnExited(Other:entity):void =
        if (Record := Records[Other]):
            Record.Locomotion.SetRunSpeed(Record.RunSpeed)
            Remove(Other)

    # Also drops bodies that left the scene after elimination or leaving
    Remove(Body:entity):void =
        var Kept:[entity]speed_record = map{}
        for (Key -> Value : Records, Key <> Body, Key.IsInScene[]):
            if (set Kept[Key] = Value) {}
        set Records = Kept
```

### How it flows
1. Subscribe to the area mesh's enter and exit events.
2. On entry, record the current `RunSpeed`, then multiply it.
3. On exit, restore the recorded value and drop the record.
4. When the component ends, restore the speed of bodies still inside.

This is a borrow-and-return shape: whoever changes a value keeps the original and provides every way back. There are two, the exit event and `OnEndSimulation`, and both read the same record.

### Explanation
#### Record the original speed in a struct
```verse
# fragment
speed_record := struct:
    Locomotion:fort_locomotion_component
    RunSpeed:float
```
Restoring a fixed number would wipe out speed changes made by other mechanics, so the value at the moment of entry is remembered and given back.

`RunSpeed` holds a copy of the number at entry, so the record stays put when the speed changes later. `Locomotion` is a reference to a component. Copying the `struct` still points at the same component, so a record taken out of the map can operate on that body ([struct](../../verse-language/struct.md)).

#### Key by body, not by person
```verse
# fragment
    var Records:[entity]speed_record = map{}
```
A player eliminated inside the area respawns as a different character entity with the default speed ([PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)). Keyed by person, the old record would remain whenever the exit event did not come, and the next entry would be skipped as "already recorded". Keyed by body, a new body gets a new record.

#### Never multiply twice, and record before changing
```verse
# fragment
        if:
            Locomotion := Other.GetComponent[fort_locomotion_component]
            not Records[Other]
        then:
```
If the enter event arrived twice for one body, handling it again would overwrite "original speed" with the already multiplied one. `not Records[Other]` prevents that.

`set Records[Other] = Record` is an `if` inside `then` so that the speed changes only when the record was written. A boosted body with no record has no way back.

#### Rebuild the map and sweep out missing bodies
```verse
# fragment
        for (Key -> Value : Records, Key <> Body, Key.IsInScene[]):
            if (set Kept[Key] = Value) {}
```
The map available here cannot delete a key, so the entries to keep go into a new map ([map](../../verse-language/map.md)). When a player was eliminated inside the area in a v44.10 session, the exit event did arrive. "Still in the scene" is a filter too, so that no record stays for a body whose exit event did not arrive. Rejected entries need no action, so the tests sit in the `for` and only the map write is in the body. The cheaper comparison comes first.

#### Give speeds back at the end as well
`OnEndSimulation` cancels the subscriptions and then restores bodies still in the scene. Without it, players inside when the area entity disappears would keep the changed speed. Subscriptions are not removed automatically, so their `cancelable` values are kept and cancelled ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

### How to place it

1. Place the area entity and add a mesh_component. The mesh asset's collision profile must let overlaps through (OverlapAll). The standard cube cannot be used as the area, because players bump into it even with `Collidable` off.
2. Add `speed_zone_component` to the same entity.
3. Set `SpeedMultiplier`: above 1 is faster, below 1 is slower.

### Variations

#### Make it a slowing swamp

Set `SpeedMultiplier` to 0.5 or similar. The code stays the same.

#### Also change backward movement

`RunSpeed` applies to forward running. Backward and similar use `JogSpeed`, so record and change it the same way.

```verse
# fragment
Locomotion.SetJogSpeed(Locomotion.JogSpeed * SpeedMultiplier)
```

#### Use a device effect instead

Where you can take a movement_modulator_device as `@editable`, call `ApplyMovementSpeed` on entry and `ClearMovementSpeed` on exit. Add `using { /Fortnite.com/Devices }` and an `@editable` field `Modulator:movement_modulator_device`.

```verse
# fragment
if (Agent := Other.GetComponent[possessable_component].Agent?):
    Boost := movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 600.0}
    Modulator.ApplyMovementSpeed(Agent, Boost)
# on exit
if (Agent := Other.GetComponent[possessable_component].Agent?):
    Modulator.ClearMovementSpeed(Agent)
```

## Anti-patterns

- Sprint speed is `SprintSpeed` on `fort_sprint_component` and is not changed by this code.
- If two areas overlap, the second records the already changed value as the original. Do not overlap them.
- A player who spawns inside the area gets no enter event. See [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md), which also covers overlap settings.
- In a v44.10 session, player characters had this component. On v43.12 they did not ([fort_locomotion_component](../../verse-api/Fortnite/fort_locomotion_component/README.md)).

## Related
[fort_locomotion_component](../../verse-api/Fortnite/fort_locomotion_component/README.md) / [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md) / [JumpPad](JumpPad.md)
