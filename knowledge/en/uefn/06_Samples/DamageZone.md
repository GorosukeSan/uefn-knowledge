# A floor that keeps dealing damage while you stand on it

> Summary: Use this for lava or poison pools that deal damage at a fixed interval while a player is on them. However many meshes the floor is made of, each player takes one hit per interval.
> Applies to: UEFN v44.10

## Problem / Background
A floor built from several meshes overlaps a player more than once at the seams, so dealing damage per mesh doubles it there. Eliminated players and players who left also have to drop out, or the floor keeps working on bodies that are no longer in play.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# One mesh of the floor. Remembers the bodies overlapping it
damage_surface := class:
    Mesh:mesh_component
    var Bodies:[]entity = array{}
    var Subscriptions:[]cancelable = array{}

    Start():void =
        set Subscriptions = array:
            Mesh.EntityEnteredEvent.Subscribe(OnEntered)
            Mesh.EntityExitedEvent.Subscribe(OnExited)

    Stop():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        set Bodies = array{}

    OnEntered(Other:entity):void =
        if (Other.GetComponent[possessable_component].Agent?, not Bodies.Find[Other]):
            set Bodies += array{Other}

    OnExited(Other:entity):void =
        set Bodies = for (Body : Bodies, Body <> Other):
            Body

    # Drop bodies that left the scene, even without an exit event
    DropMissing():void =
        set Bodies = for (Body : Bodies, Body.IsInScene[]):
            Body

# Attach to the floor entity. Its own mesh and all descendant meshes act as one floor
damage_zone_component<public> := class<final_super>(component):
    # Damage taken per hit
    @editable
    DamageAmount<public>:float = 10.0

    # Seconds between hits
    @editable
    IntervalSeconds<public>:float = 1.0

    MinSeconds:float = 0.1

    var Surfaces:[]damage_surface = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Surfaces = for (Mesh : Entity.FindDescendantComponents(mesh_component)):
            damage_surface{Mesh := Mesh}
        for (Surface : Surfaces):
            Surface.Start()

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(Max(IntervalSeconds, MinSeconds))
            Step()

    OnEndSimulation<override>():void =
        for (Surface : Surfaces):
            Surface.Stop()
        set Surfaces = array{}
        (super:)OnEndSimulation()

    Step():void =
        for (Surface : Surfaces):
            Surface.DropMissing()
        # Decide everyone first, then deal damage
        Targets := GetTargets()
        for (Character : Targets):
            Character.Damage(DamageAmount)

    # Collects the players on the floor, once each
    GetTargets():[]fort_character =
        var Seen:[]entity = array{}
        for:
            Surface : Surfaces
            Body : Surface.Bodies
            not Seen.Find[Body]
            Character := GetActiveCharacter[Body]
        do:
            set Seen += array{Body}
            Character

    # Fails for an eliminated player and for the old body left from before a respawn
    GetActiveCharacter(Body:entity)<transacts><decides>:fort_character =
        Agent := Body.GetComponent[possessable_component].Agent?
        Character := player[Agent].GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[] = Body
        Character
```

### How it flows
1. At the start, it collects the meshes on its own entity and all descendants and makes one `damage_surface` per mesh.
2. Each `damage_surface` listens to enter and exit events and remembers the bodies (character entities) overlapping that mesh.
3. Every `IntervalSeconds`, `Step` collects the players on the floor, once each, and damages them.

The events only remember who is where; damage is dealt in one place, `Step`. Someone who has left is simply absent from the next `GetTargets`, so nothing has to be stopped.

If a device volume is enough, placing a [damage_volume_device](../../verse-api/Fortnite/damage_volume_device/README.md) is quicker. Use this sample when you want to combine meshes of any shape or decide in code who takes damage.

### Explanation
#### Remember per mesh, count once per floor
```verse
damage_surface := class:
    Mesh:mesh_component
    var Bodies:[]entity = array{}
```
With two meshes side by side, a player on the seam overlaps both. If one array remembered everybody, the exit from one mesh would remove the player and the damage would stop while they still stand on the other. Calling `Damage` per mesh instead would double it on the seam.

So remembering is split per mesh, and duplicates are dropped when collecting. The enter and exit events pass only the other entity, not which mesh sent them. Creating one `damage_surface` per mesh and subscribing its methods is what tells them apart.

#### Skip duplicates in the for conditions
```verse
        for:
            Surface : Surfaces
            Body : Surface.Bodies
            not Seen.Find[Body]
            Character := GetActiveCharacter[Body]
        do:
            set Seen += array{Body}
            Character
```
The nested loop over meshes and bodies is written as one `for`. Nothing happens to a body already counted or one that cannot take damage, so both checks are conditions and skip `do:` entirely.

A `for` returns an array of the last value of its body. Rejected elements are not in the array, so the result holds only the players to damage. Splitting with an `if` in the body would add one element for each rejected body too ([for](../../verse-language/for.md)).

#### Decide everyone first, then deal damage
```verse
        Targets := GetTargets()
        for (Character : Targets):
            Character.Damage(DamageAmount)
```
The parentheses of a `for` are a failure context, so writing `GetTargets`, which has no effect specifier, directly inside them is error V3512. Store the result first, then loop.

`Damage` has no effect specifier either and cannot be a condition. It sits in the body, which keeps choosing and damaging apart.

#### Reject eliminated players and old bodies in one function
```verse
        Agent := Body.GetComponent[possessable_component].Agent?
        Character := player[Agent].GetFortCharacter[]
        Character.IsActive[]
        Character.GetEntity[] = Body
        Character
```
`IsActive[]` fails while the player is eliminated. After a respawn the character is a different entity, and the old body stays in the scene for a few seconds. `GetEntity[] = Body` checks that the remembered body is the current one, so the old body does not send damage to the player who respawned far away ([Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)).

The function is `<transacts><decides>` so that it can be called from `if` and `for` conditions.

#### Clean up leavers by checking the scene
```verse
        set Bodies = for (Body : Bodies, Body.IsInScene[]):
            Body
```
The body of an eliminated player or a leaver disappears from the scene. `Step` drops such bodies first every time, so none remain even without an exit event. There is no per-player map, so no cleanup on `PlayerRemovedEvent` is needed.

#### Stepping in and out does not add hits
A single `loop` keeps time for the whole floor. The first hit comes between 0 and `IntervalSeconds` after entering, and re-entering does not change the floor's interval. To make the moment of entry the first hit, use "Deal the first hit on contact" below.

### How to place it
1. Create an empty entity and add `damage_zone_component`.
2. Under it, place the mesh entities that form the floor. Use a collision profile that lets overlaps through (OverlapAll).
3. Make them reach a little above foot level.
4. Set `DamageAmount` and `IntervalSeconds`.

Every descendant mesh becomes part of the damage area. Keep purely visual meshes outside this entity.

### Variations
#### Deal the first hit on contact
Change the `Sleep` in `OnSimulate` to `Sleep(MinSeconds)` and replace `Step`.

```verse
# Add to the class. The next time each body can be hit
    var NextTimes:[entity]float = map{}

    Step():void =
        for (Surface : Surfaces):
            Surface.DropMissing()
        Now := GetSimulationElapsedTime()
        # Keep only the bodies that are still waiting
        var Waiting:[entity]float = map{}
        for (Body -> Time : NextTimes, Time > Now, Body.IsInScene[]):
            if (set Waiting[Body] = Time) {}
        set NextTimes = Waiting
        Targets := GetTargets()
        for (Character : Targets, Body := Character.GetEntity[], not NextTimes[Body]):
            if (set NextTimes[Body] = Now + IntervalSeconds) {}
            Character.Damage(DamageAmount)
```
The wait is kept per body, so a player who steps on gets the first hit at the next check. Leaving and coming straight back does not hit again while the previous wait is still running. A respawn gives a new body, and with it a new wait.

#### Make it a healing floor
```verse
# Replaces the Damage line in Step
            Character.Heal(DamageAmount)
```

#### Spare players who are down
```verse
# Add after IsActive in GetActiveCharacter
        not Character.IsDownButNotOut[]
```

## Anti-patterns
- Expecting damage right after a respawn. With default island settings, health did not drop for about 5 seconds after a respawn, even on the floor (v44.10). `DamagedEvent` still arrives during that time, with an amount of 0.
- Expecting health to drop first. `Damage` takes from the shield when there is one ([Damage](../../verse-api/Fortnite/damageable/README.md)). Passing only an amount also carries no information about who dealt it.
- Relying on an exact interval. `Sleep` returns on an update after the requested time, so the interval is slightly longer than `IntervalSeconds`.
- Placing spawn points inside the floor. Players who are inside from the start produce no enter event ([Designing area detection](../02_SceneGraphDesign/VolumeZoneDesign.md)).
- Adding meshes later. They are collected once at the start, so a mesh added afterwards is not part of the floor.

## Related
- [Volume and zone design](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [Speed up inside a zone](SpeedZone.md)
- [Cleanup on player leave](../04_Gameplay_Platform/PlayerLeaveCleanup.md)
