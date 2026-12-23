# A two-way warp gate

> Summary: For linking two places so that entering either gate moves the player to the other.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

With a two-way link, arriving also counts as entering the destination gate, so the player bounces between the two. A time-based cooldown ignores a player who steps out and back in while it runs.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# Event receiver for one gate
gate_listener := class:
    Owner:teleport_gate_component
    Gate:entity
    Destination:entity

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?):
            Owner.Send(Other, Agent, Gate, Destination)

    OnExited(Other:entity):void =
        Owner.Leave(Other, Gate)

# Add to the parent entity. Its two children become the gates
teleport_gate_component<public> := class<final_super>(component):
    # How far above the exit to place the player (cm)
    @editable
    ArrivalHeight:float = 100.0

    # Bodies (character entities) that just arrived, and the gate they arrived at
    var Arrived:[entity]entity = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Gates := Entity.GetEntities()
        if (First := Gates[0], Second := Gates[1]):
            Connect(First, Second)
            Connect(Second, First)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Arrived = map{}
        (super:)OnEndSimulation()

    Connect(Gate:entity, Destination:entity):void =
        if (Mesh := Gate.GetComponent[mesh_component]):
            Listener := gate_listener{Owner := Self, Gate := Gate, Destination := Destination}
            set Subscriptions += array{Mesh.EntityEnteredEvent.Subscribe(Listener.OnEntered)}
            set Subscriptions += array{Mesh.EntityExitedEvent.Subscribe(Listener.OnExited)}

    Send(Body:entity, Agent:agent, Gate:entity, Destination:entity):void =
        # Do not send back a player who just arrived at this gate
        if (Arrived[Body] = Gate):
            return
        Goal := Destination.GetGlobalTransform()
        Position := Goal.Translation + vector3{Up := ArrivalHeight}
        # If the move fails, the whole condition fails and the arrival record is rolled back
        if (Character := Agent.GetFortCharacter[], set Arrived[Body] = Destination, Character.TeleportTo[Position, Goal.Rotation]) {}

    Leave(Body:entity, Gate:entity):void =
        if (Arrived[Body] = Gate):
            Forget(Body)

    # Also drops bodies that left the scene after elimination or leaving
    Forget(Body:entity):void =
        var Kept:[entity]entity = map{}
        for (Key -> Value : Arrived, Key <> Body, Key.IsInScene[]):
            if (set Kept[Key] = Value) {}
        set Arrived = Kept
```

### How it flows
1. At the start, the two child entities are paired as "here" and "there" and `Connect` is called in both directions.
2. When a player enters a child's mesh, its `gate_listener` calls `Send`.
3. Unless the player has just arrived, `Send` records the destination and calls `TeleportTo`.
4. When the player leaves the arrival gate, `Leave` removes the record.

One gate only knows its entry and its destination; the return trip is the same thing built the other way round. The record that stops the bounce is shared by both gates, so it lives in the component.

### Explanation
#### Let the listener carry which gate fired
```verse
# fragment
gate_listener := class:
    Owner:teleport_gate_component
    Gate:entity
    Destination:entity
```
The enter and exit events pass only the entity that moved, not the mesh that noticed it. So one object is created per gate and its methods are subscribed. The returned `cancelable` values are collected and cancelled in `OnEndSimulation` ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

#### Stop the bounce by "has left", not by time
```verse
# fragment
        if (Arrived[Body] = Gate):
            return
```
In a two-way link, arriving also enters the other gate. A cooldown of a few seconds would help, but a player who steps out and back in during it is ignored, and no further enter event comes while they stand there. With "has left once" as the signal, stepping straight back in works.

The key is the character entity. Respawning gives a new one, so a player eliminated at the exit does not block the next body ([PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md)).

#### Put the record and the move in one condition
```verse
# fragment
        if (Character := Agent.GetFortCharacter[], set Arrived[Body] = Destination, Character.TeleportTo[Position, Goal.Rotation]) {}
```
The record is written first so that the player already counts as "just arrived" at the moment of the move. But if the move fails, the record should not remain.

`TeleportTo` is `<decides><transacts>`, so it can sit in the same condition as the `set`. When the move fails, the whole condition fails and the earlier `set` is rolled back. No `else` is needed to clean up ([decides](../../verse-language/decides.md)). There is nothing left to do in the body, hence `{}`.

Recording after `TeleportTo` instead would send the player back if the arrival event were handled first.

#### On exit, check the arrival gate only
`Leave` removes the record only when the gate being left is the recorded one. If the exit notice from the departure mesh arrives after the destination was recorded, removing without comparing gates would drop the record, and the bounce would not be stopped.

The map available here cannot delete a key, so `Forget` rebuilds it from the entries to keep. The `Key.IsInScene[]` filter drops records of eliminated or departed bodies at the same time ([map](../../verse-language/map.md)).

### How to place it

1. Place a parent entity and add `teleport_gate_component`.
2. Create two child entities, each with a mesh_component whose collision profile lets overlaps through.
3. Move the children to the two places. A child's rotation becomes the arrival direction.
4. If players end up in the floor, increase `ArrivalHeight`.

### Variations

#### One-way only

Call `Connect` once to send only from the first to the second.

```verse
# fragment
if (First := Gates[0], Second := Gates[1]):
    Connect(First, Second)
```

#### Keep the current facing

Pass the current view rotation instead of the exit's rotation, because `TeleportTo` applies its rotation to the view too.

```verse
# fragment
if:
    Character := Agent.GetFortCharacter[]
    Current := Character.GetGlobalViewTransform().Rotation
    set Arrived[Body] = Destination
    Character.TeleportTo[Position, Current]
then {}
```

#### Cycle through three or more gates

Link each child to the next, and the last to the first.

```verse
# fragment
for (Index -> Gate : Gates):
    if (Next := Gates[Index + 1]):
        Connect(Gate, Next)
    else if (First := Gates[0]):
        Connect(Gate, First)
```

## Anti-patterns

- `TeleportTo` fails if the arrival point is inside a colliding box, and this code then does nothing (section 9 of [TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md)). Whether a player can arrive inside an overlap-only mesh has not been checked. If it fails, raise the point out of the mesh with `ArrivalHeight` or place a separate child entity as the arrival point.
- The rotation passed to `TeleportTo` also turns the view.
- The `TeleportTo` overload taking `/Verse.org/SpatialMath` types is available to projects uploaded on v44.00 or later.
- Momentum can carry over. If it matters, add the short stasis in section 2 of [TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md).

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
[TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md) / [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md) / [TeleportTo](../../verse-api/Fortnite/fort_character/TeleportTo.md)
