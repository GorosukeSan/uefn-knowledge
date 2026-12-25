# A trigger that activates when you stay on it

> Summary: Use this when one player has to stay in place for a while to activate something, such as a door that opens after standing on a mark for 3 seconds. You can choose whether progress drains or drops to 0 when they leave.
> Applies to: UEFN v44.10

## Problem / Background
A wait started on the enter event does not know when the player steps off, is eliminated or leaves. It also needs rules for a second player stepping in and for what happens to progress when the first one walks away.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# What happens to progress when the player leaves
hold_leave_rule<public> := enum:
    # Goes back little by little
    Drain
    # Drops to 0 at once
    Reset

# Attach to the same entity as the area mesh
hold_to_activate_component<public> := class<final_super>(component):
    # Seconds to stay before it activates
    @editable
    HoldSeconds<public>:float = 3.0

    @editable
    LeaveRule<public>:hold_leave_rule = hold_leave_rule.Drain

    # Seconds after an activation before it can be filled again
    @editable
    RestSeconds<public>:float = 5.0

    TickSeconds:float = 0.1

    ActivatedSignal:event(player) = event(player){}

    var Occupants:[]entity = array{}
    var Holder:?player = false
    var Progress:float = 0.0
    var Subscriptions:[]cancelable = array{}

    # Announces the player who activated it
    ActivatedEvent<public>():listenable(player) =
        ActivatedSignal

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array:
                Mesh.EntityEnteredEvent.Subscribe(OnEntered)
                Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnSimulate<override>()<suspends>:void =
        loop:
            Player := HoldUntilFull()
            ActivatedSignal.Signal(Player)
            Sleep(Max(RestSeconds, TickSeconds))

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Occupants = array{}
        set Holder = false
        set Progress = 0.0
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Other.GetComponent[possessable_component].Agent?, not Occupants.Find[Other]):
            set Occupants += array{Other}

    OnExited(Other:entity):void =
        set Occupants = for (Body : Occupants, Body <> Other):
            Body

    # Waits until progress is full and returns the player who activated it
    HoldUntilFull()<suspends>:player =
        Restart(false)
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(TickSeconds)
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
            set LastTime = Now
            if (Progress >= 1.0, Player := Holder?):
                return Player

    Step(DeltaSeconds:float):void =
        # Drop bodies that left the scene, even without an exit event
        set Occupants = for (Body : Occupants, Body.IsInScene[]):
            Body
        Change := DeltaSeconds / Max(HoldSeconds, TickSeconds)
        if (Player := GetFirstPlayer[]):
            # Start over when a different player takes over
            if (not Holder? = Player):
                Restart(option{Player})
            set Progress += Change
        else:
            case (LeaveRule):
                hold_leave_rule.Drain => set Progress = Max(0.0, Progress - Change)
                hold_leave_rule.Reset => set Progress = 0.0

    Restart(NextHolder:?player):void =
        set Holder = NextHolder
        set Progress = 0.0

    # The player inside who entered first. Fails when nobody is there
    GetFirstPlayer()<transacts><decides>:player =
        Standing := for (Body : Occupants, Player := GetStandingPlayer[Body]):
            Player
        Standing[0]

    # Fails for an eliminated player and for the old body left from before a respawn
    GetStandingPlayer(Body:entity)<transacts><decides>:player =
        Agent := Body.GetComponent[possessable_component].Agent?
        Player := player[Agent]
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[] = Body
        Player
```

### How it flows
1. Enter and exit events of the area mesh remember the bodies (character entities) inside in `Occupants`.
2. Every 0.1 seconds `Step` runs and adds progress for the player who entered first. With nobody inside, it lowers progress according to `LeaveRule`.
3. When progress is full, `HoldUntilFull` returns that player and `ActivatedEvent` announces it.
4. It rests for `RestSeconds` and starts again from 0.

[Capture a zone by staying inside it](CaptureZone.md) is a contest between teams: progress stops while two teams are inside, and the zone keeps an owner afterwards. This one is activated by a single player. It has no opponents and no owner; it announces the activation once and is done.

### Explanation
#### Write "fill, announce, rest" from top to bottom
```verse
        loop:
            Player := HoldUntilFull()
            ActivatedSignal.Signal(Player)
            Sleep(Max(RestSeconds, TickSeconds))
```
`HoldUntilFull` is a `<suspends>` function that does not return until progress is full. It returns the player who activated it, ready to be announced on the next line. No variable is needed for "filling" or "resting", because the running line is the current stage.

`Step` does not run during the rest, so standing there adds nothing. Enter and exit are received with `Subscribe`, so players who come and go during the rest are still remembered correctly.

#### Choose the leaving rule with an enum
```verse
            case (LeaveRule):
                hold_leave_rule.Drain => set Progress = Max(0.0, Progress - Change)
                hold_leave_rule.Reset => set Progress = 0.0
```
Two `logic` values for "drain" and "reset" would allow both to be `true`. An `enum` always holds exactly one choice. Every value is listed, so no `_` is needed, and forgetting a value added later stops the compile ([case](../../verse-language/case.md)).

`Drain` goes back at the same speed as filling. `Max(0.0, …)` keeps it from going below 0.

#### One progress value, one player filling it
```verse
            if (not Holder? = Player):
                Restart(option{Player})
            set Progress += Change
```
Another player stepping in does not speed things up while the first one is there. When the first leaves and it becomes someone else's turn, progress starts from 0. If the same player comes back while it is draining, it continues.

Starting over happens only when the player changes, while adding happens every time. Merging them into one condition would tie the addition to the change, so it stays outside the `if`.

#### Return the first player from a function that can fail
```verse
        Standing := for (Body : Occupants, Player := GetStandingPlayer[Body]):
            Player
        Standing[0]
```
`Occupants` is in order of entry. With eliminated players and old bodies skipped by the condition, the first one left is the player who entered first. With nobody there, `Standing[0]` fails and so does the whole function. The caller only needs `if` / `else` for "someone" and "nobody".

#### Treat an eliminated player as having left
```verse
        Character.IsActive[]
        Character.GetEntity[] = Body
        Player
```
`IsActive[]` fails while the player is eliminated, and after a respawn the body is a different entity, so both count as "not inside". Someone eliminated in the area who respawned far away does not keep filling it ([Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)). The body of a player who left is dropped by `IsInScene[]` at the start of `Step`.

#### Add the time that passed
```verse
            Now := GetSimulationElapsedTime()
            Step(Now - LastTime)
```
`Sleep(0.1)` returns on an update after 0.1 seconds. Adding a fixed amount each time would fall behind by that much, so the difference from the previous check is added. `Step` divides by `Max(HoldSeconds, TickSeconds)` so that a `HoldSeconds` of 0 does not break the division.

### How to place it
1. Create an entity and give it a mesh for the area, with a collision profile that lets overlaps through.
2. Add `hold_to_activate_component` to the same entity.
3. Set `HoldSeconds` and `RestSeconds`, and choose `LeaveRule`.
4. Build the result in another component that subscribes to `ActivatedEvent`.

### Variations
#### Remove a wall on activation
```verse
# Attach to the wall entity. Make the wall a direct child of the area entity
hold_wall_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Switch := Entity.GetParent[].GetComponent[hold_to_activate_component]):
            set Subscriptions = array{Switch.ActivatedEvent().Subscribe(OnActivated)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnActivated(Player:player):void =
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Mesh.Visible = false
            set Mesh.Collidable = false
            set Mesh.Queryable = false
```
However many walls you place, the code of the area stays the same.

#### Activate only once
```verse
# Replaces OnSimulate
    OnSimulate<override>()<suspends>:void =
        ActivatedSignal.Signal(HoldUntilFull())
```
There is no `loop`, so it ends after one announcement.

#### Show progress to the player filling it
Remove the demo `OnSimulate` from `progress_bar_hud_component` in [Show progress as a bar](ProgressBarHud.md) and add that component to the same entity. Replace `Restart`, and call `ShowProgress()` at the end of `Step`.

```verse
    # Empty the previous player's bar, then switch to the next player
    Restart(NextHolder:?player):void =
        set Progress = 0.0
        ShowProgress()
        set Holder = NextHolder

    ShowProgress():void =
        if (Bar := Entity.GetComponent[progress_bar_hud_component], Player := Holder?):
            Bar.SetProgress(Player, Progress)
```
`Restart` draws 0 first so that a half-filled bar is not left on the previous player's screen when the player changes.

#### Require two or more players
If they stand in separate places at the same time, use the shape of [A door that opens when every plate is stood on](PressurePlates.md).

## Anti-patterns
- Placing spawn points inside the area. Players who are inside from the start produce no enter event ([Designing area detection](../02_SceneGraphDesign/VolumeZoneDesign.md)).
- Expecting the player to step off first. Someone still standing there when the rest ends starts filling it again right away.
- Carrying progress into the next round. To prevent it, call `Restart(false)` from a `SubscribeRoundEnded` handler ([Player join and round-boundary lifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)).

## Related
- [Capture a zone by staying inside it](CaptureZone.md)
- [Volume and zone design](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [Show progress as a bar](ProgressBarHud.md)
