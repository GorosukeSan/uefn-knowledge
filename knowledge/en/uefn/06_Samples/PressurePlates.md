# A door that opens when every plate is stood on

> Summary: A sample for co-op gimmicks such as "two players stand on their own plates to open the door".
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

You want to know that all plates are occupied at the same time, including when someone leaves or is eliminated while standing on one.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

plate_changed_event<public> := class(scene_event){}

# One rider
plate_rider := struct:
    Player:player
    Character:fort_character
    Elimination:cancelable

# Put this on the detection mesh above each plate
pressure_plate_component<public> := class<final_super>(component):
    # Keyed by the entity of the character on the plate
    var Riders:[entity]plate_rider = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions += array{Mesh.EntityEnteredEvent.Subscribe(OnEntered)}
            set Subscriptions += array{Mesh.EntityExitedEvent.Subscribe(OnExited)}
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions += array{Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)}

    OnEndSimulation<override>():void =
        for (S : Subscriptions):
            S.Cancel()
        set Subscriptions = array{}
        for (Rider : Riders):
            Rider.Elimination.Cancel()
        set Riders = map{}
        (super:)OnEndSimulation()

    IsPressed<public>()<decides><reads>:void =
        Riders.Length > 0

    OnEntered(Other:entity):void =
        if:
            not Riders[Other]
            Agent := Other.GetComponent[possessable_component].Agent?
            Player := player[Agent]
            Character := Player.GetFortCharacter[]
        then:
            Rider := plate_rider:
                Player := Player
                Character := Character
                Elimination := Character.EliminatedEvent().Subscribe(OnEliminated)
            if (set Riders[Other] = Rider) {}
            Notify()

    OnExited(Other:entity):void =
        if (Riders[Other]):
            Remove(Other)

    OnPlayerRemoved(Gone:player):void =
        for (Key->Rider : Riders, Rider.Player = Gone):
            Remove(Key)

    # An eliminated rider is removed without waiting for an exit event
    OnEliminated(Result:elimination_result):void =
        for (Key->Rider : Riders, Rider.Character = Result.EliminatedCharacter):
            Remove(Key)

    Remove(Gone:entity):void =
        if (Leaving := Riders[Gone]):
            Leaving.Elimination.Cancel()
        var Kept:[entity]plate_rider = map{}
        for (Key->Rider : Riders, Key <> Gone):
            if (set Kept[Key] = Rider) {}
        set Riders = Kept
        Notify()

    Notify():void =
        Entity.SendUp(plate_changed_event{})

# Put this on the door entity
plate_door_component<public> := class<final_super>(component):
    SetOpen<public>(Open:logic):void =
        Solid := if (Open?) then false else true
        for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
            set Mesh.Visible = Solid
            set Mesh.Collidable = Solid
            set Mesh.Queryable = Solid

# Put this on the parent of the plates and the door
plate_gate_component<public> := class<final_super>(component):
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (plate_changed_event[SceneEvent]):
            Check()
            return true
        false

    Check():void =
        var Plates:int = 0
        var Pressed:int = 0
        for (Child : Entity.GetEntities(), Plate := Child.GetComponent[pressure_plate_component]):
            set Plates += 1
            if (Plate.IsPressed[]):
                set Pressed += 1
        if (Plates > 0, Pressed = Plates):
            for (Child : Entity.GetEntities(), Door := Child.GetComponent[plate_door_component]):
                Door.SetOpen(true)
```


### How it flows
1. Each plate records the bodies on it in `Riders`, using the enter and exit events of its detection mesh.
2. When that changes, it sends `plate_changed_event` to the parent.
3. The parent recounts the child plates and opens the door when all are pressed.

A plate knows only who is on it; only the parent knows how many plates must be pressed. The opening rule can change without touching the stepping logic.

### Explanation
#### Key by the body, and keep what you need later
```verse
# fragment
plate_rider := struct:
    Player:player
    Character:fort_character
    Elimination:cancelable
```
The key of `Riders` is the character entity that came in. The exit event also delivers an entity, so it can be removed even if the player can no longer be read from it.

The leaving notice arrives as a `player` and the elimination notice as a `fort_character`, so the value holds both for reverse lookup.

#### Do nothing unless everything holds
```verse
# fragment
        if:
            not Riders[Other]
            Agent := Other.GetComponent[possessable_component].Agent?
            Player := player[Agent]
            Character := Player.GetFortCharacter[]
        then:
```
Not yet registered, a player's body, and a readable character. Every failure is treated the same (do nothing), so they are one `if`. `not Riders[Other]` comes first so a registered body is not examined further and elimination is not subscribed twice.

`Subscribe` is not part of the condition; it is called inside `then:`. It is `<transacts>`, so it could be written in the condition, but here the condition only checks, and subscribing and recording come after the outcome is decided. Then nobody has to wonder what happens to the subscription when a later condition fails ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

#### Provide three ways out
```verse
# fragment
    OnPlayerRemoved(Gone:player):void =
        for (Key->Rider : Riders, Rider.Player = Gone):
            Remove(Key)
```
The exit event, leaving the session and elimination all lead to `Remove`. A missed one leaves the plate pressed with nobody on it. The body changes on every respawn, so a stale key would never get another chance to be cleared.

`Remove` rebuilds `Riders` while this loop runs, which is safe because `for` iterates the contents it had at the start ([for](../../verse-language/for.md)).

#### Remove from a map by copying what stays
```verse
# fragment
        var Kept:[entity]plate_rider = map{}
        for (Key->Rider : Riders, Key <> Gone):
            if (set Kept[Key] = Rider) {}
        set Riders = Kept
```
The `for` condition picks the pairs to keep and the body writes them ([map](../../verse-language/map.md)).

#### Count in the body instead of filtering
```verse
# fragment
        for (Child : Entity.GetEntities(), Plate := Child.GetComponent[pressure_plate_component]):
            set Plates += 1
            if (Plate.IsPressed[]):
                set Pressed += 1
```
Children that are not plates are filtered out by the condition. Filtering on "pressed" too would drop idle plates from the count and lose the total. Every plate needs something done (counting it), so the pressed test is an `if` in the body.

Because everything is recounted on each notice, no running total can drift.

#### Stay closed with zero plates
```verse
# fragment
        if (Plates > 0, Pressed = Plates):
```
With no plates found, `Pressed = Plates` holds as 0 and 0. `Plates > 0` sits in the same condition so a wrong setup does not open the door.

#### Answer "is it pressed" by failing
```verse
# fragment
    IsPressed<public>()<decides><reads>:void =
        Riders.Length > 0
```
The caller just writes `if (Plate.IsPressed[]):`. It only reads state, hence `<reads>`. With `<decides>` alone it could not be called from an `if` condition ([decides](../../verse-language/decides.md)).

### How to place it
1. Add `plate_gate_component` to a parent entity.
2. Create plate entities as children with a detection mesh reaching a little above the floor and `pressure_plate_component`. Give the mesh overlap collision and turn `Visible` off.
3. Place the visible floor as a separate entity.
4. Create a door entity as a child with its mesh and `plate_door_component`.

### Variations

#### Close when someone steps off

```verse
# fragment
if (Plates > 0):
    Open := if (Pressed = Plates) then true else false
    for (Child : Entity.GetEntities(), Door := Child.GetComponent[plate_door_component]):
        Door.SetOpen(Open)
```

Replace the last `if` in `Check`. Turn "all occupied" into a logic and pass it to the door every time.

#### Require only some plates

```verse
# fragment
@editable
Required<public>:int = 2

IsEnough(Pressed:int)<decides><transacts>:void =
    Pressed >= Required
```

In `Check`, use `IsEnough[Pressed]` as the condition instead of `Pressed = Plates`.

## Anti-patterns

Once open, the door stays open. To close it when players step off, use the variation above.

A blocking detection mesh pushes players out. On v44.10, `Queryable = false` also stops the events ([VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)).

Someone already inside at start may get no enter event (item 9 of the same page).

Whether an exit event arrives when a rider is eliminated is not verified; `EliminatedEvent` removes the rider either way. Keep plates far enough apart that one player cannot cover two.

Checked: the sample and the variation fragments (merged into the sample) pass the type check on v44.10. Not verified: behavior in UEFN, and the events on elimination or leaving.

## Related
- [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [PlayerLeaveCleanup](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md)
- [SwitchSequence](SwitchSequence.md)
