# Chase the nearest player

> Summary: Use this when a placed object should find the nearest player and chase them, give up when they get far away, and pick again when they are eliminated or leave.
> Applies to: UEFN v44.10

## Problem / Background
If the entity moves a fixed distance per update, its speed depends on the update interval. And if it holds on to one character, it keeps aiming at an old body after a respawn.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# Attach to the entity that chases. It only moves horizontally
chase_player_component<public> := class<final_super>(component):
    # Distance covered per second (cm)
    @editable
    MoveSpeed:float = 300.0

    # Finds players closer than this (cm)
    @editable
    FindDistance:float = 1500.0

    # Loses the target beyond this (cm). Make it longer than FindDistance
    @editable
    LoseDistance:float = 2200.0

    # Stops this far from the target (cm)
    @editable
    StopDistance:float = 150.0

    # Seconds between searches while there is no target
    @editable
    SearchSeconds:float = 0.3

    OnSimulate<override>()<suspends>:void =
        loop:
            if (Target := FindNearest[]):
                Chase(Target)
            Sleep(Max(SearchSeconds, 0.1))

    # Returns when the target can no longer be chased
    Chase(Target:player)<suspends>:void =
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            DeltaSeconds := Now - LastTime
            set LastTime = Now
            if (Goal := GetPositionWithin[Target, LoseDistance]):
                StepToward(Goal, DeltaSeconds)
            else:
                break

    # The nearest player within FindDistance. Fails if there is none
    FindNearest()<transacts><decides>:player =
        Playspace := Entity.GetPlayspaceForEntity[]
        var Nearest:?player = false
        var NearestGap:float = FindDistance
        for:
            Player : Playspace.GetPlayers()
            Position := GetPositionWithin[Player, NearestGap]
        do:
            set Nearest = option{Player}
            set NearestGap = GetGap(Position)
        Nearest?

    # Position of a player who is not eliminated and is closer than Range. Fails otherwise
    GetPositionWithin(Player:player, Range:float)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        GetGap(Position) < Range
        Position

    # Distance without the height difference
    GetGap(Position:vector3)<transacts>:float =
        DistanceForwardLeft(Entity.GetGlobalTransform().Translation, Position)

    StepToward(Goal:vector3, DeltaSeconds:float):void =
        Current := Entity.GetGlobalTransform()
        Gap := GetGap(Goal)
        KeepGap := Max(StopDistance, 1.0)
        if (Gap > KeepGap):
            ToGoal := Goal - Current.Translation
            Direction := vector3{Forward := ToGoal.Forward / Gap, Left := ToGoal.Left / Gap, Up := 0.0}
            MoveLength := Min(MoveSpeed * DeltaSeconds, Gap - KeepGap)
            NewTransform := transform:
                Translation := Current.Translation + Direction * MoveLength
                Rotation := MakeShortestRotationBetween(vector3{Forward := 1.0}, Direction)
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

### How it flows
1. `FindNearest` picks the nearest player within `FindDistance`. If there is none, it waits a little and searches again.
2. Once found, `Chase` moves a small step toward the target's current position every tick.
3. It stops `StopDistance` short of the target.
4. `Chase` ends when the target gets farther than `LoseDistance`, is eliminated, or leaves, and the loop goes back to step 1.

"Whom to chase" and "how to approach" are separate. Only `FindNearest` chooses and only `StepToward` moves, so you can change the choice without touching the movement.

To make an NPC walk, use a spawner and `npc_actions_component.NavigateTo` instead ([NPC spawners and controlling NPCs](../04_Gameplay_Platform/NpcSpawnerDevices.md)). This sample is for moving an entity with a mesh directly.

### Explanation
#### Multiply the speed per second by the elapsed time
```verse
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            DeltaSeconds := Now - LastTime
            set LastTime = Now
```
`Sleep(0.0)` waits until the next tick, and each step is `MoveSpeed * DeltaSeconds` long. With a fixed "10 cm per step", the speed would change whenever the tick interval changes. Multiplying by the elapsed time keeps `MoveSpeed` meaning "cm per second" ([Same-frame processing order and when to use Sleep](../01_VerseLanguage/FrameTimingAndSleep.md)).

`LastTime` starts from the current time on every `Chase`, so the time spent searching is not added to the first step.

#### Keep the "can still chase" conditions in one place
```verse
    GetPositionWithin(Player:player, Range:float)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Position := Character.GetEntity[].GetGlobalTransform().Translation
        GetGap(Position) < Range
        Position
```
A player who left or was eliminated fails at `Character.IsActive[]`, and one who is too far fails at the distance line. For the chaser they all mean the same thing, "cannot chase any more", so they are listed in one function. Choosing and chasing both use it and differ only in the distance they pass, so a condition you add later applies to both.

What it remembers is the `player`, not the character. The body entity is a different one after a respawn, so the position is looked up from `GetFortCharacter[]` every time ([Attaching things to a player](../02_SceneGraphDesign/PlayerEntity.md)).

#### Find the nearest by shrinking the range
```verse
        for:
            Player : Playspace.GetPlayers()
            Position := GetPositionWithin[Player, NearestGap]
        do:
            set Nearest = option{Player}
            set NearestGap = GetGap(Position)
        Nearest?
```
`NearestGap` starts at `FindDistance` and shrinks each time someone closer is found. The next player must be closer than that to pass, so the last one kept is the nearest. The clause is evaluated again for each element, so the value the body just set is used for the next player.

Nothing happens for players who do not pass, so the test is in the `for` clause and the writes are in the body. If nobody passes, `Nearest?` fails and so does the caller's `if`.

#### Make the lose distance longer than the find distance
If both were the same, a player moving back and forth across the border would be found and lost over and over. With a longer `LoseDistance`, stepping slightly away does not end the chase.

#### Cap the step by the remaining distance
```verse
        if (Gap > KeepGap):
            ToGoal := Goal - Current.Translation
            Direction := vector3{Forward := ToGoal.Forward / Gap, Left := ToGoal.Left / Gap, Up := 0.0}
            MoveLength := Min(MoveSpeed * DeltaSeconds, Gap - KeepGap)
```
`Min` limits the step to the distance that is left, so even a high speed does not overshoot the stopping point and swing back.

`KeepGap` is at least 1 cm even if `StopDistance` is 0. The direction is divided by `Gap`, and this avoids dividing by zero when the entity is exactly above or below the target.

#### Carry over the scale, not only the position
When you build a new `transform`, a `Scale` you leave out becomes the default of 1. Passing `Current.Scale` keeps an enlarged object from snapping back to its original size when it starts moving. `Rotation` turns `Forward` toward the target; any tilt you placed it with is not kept.

### How to place it
1. Place the entity that should chase and add a `mesh_component`.
2. Add `chase_player_component` to the same entity.
3. Make the front of the mesh face `Forward`. If it does not, move the mesh to a child entity and correct it with the child's rotation.
4. Set `MoveSpeed`, `FindDistance`, `LoseDistance` and `StopDistance`. Distances are in cm. Make `StopDistance` larger than the distance from the center of the mesh to its face plus about 50 cm. If it is smaller, a mesh with collision pushes the player along as it moves.

### Variations
#### Switch when someone much closer appears
Add an `@editable` `float` named `SwitchMargin` (for example 300.0).

```verse
    # Succeeds if someone is closer than the current target by more than SwitchMargin
    HasBetterTarget(Target:player)<transacts><decides>:void =
        Nearer := FindNearest[]
        Nearer <> Target
        NearerGap := GetGap(GetPositionWithin[Nearer, LoseDistance])
        TargetGap := GetGap(GetPositionWithin[Target, LoseDistance])
        NearerGap + SwitchMargin < TargetGap
```

Add it to the condition in `Chase`. The chase then also ends when switching is better, and the loop picks again. The margin keeps the target from flipping between two players at about the same distance.

```verse
            if (Goal := GetPositionWithin[Target, LoseDistance], not HasBetterTarget[Target]):
```

#### Go back to the starting place after losing the target
```verse
    OnSimulate<override>()<suspends>:void =
        Home := Entity.GetGlobalTransform()
        loop:
            if (Target := FindNearest[]):
                Chase(Target)
                Entity.SetGlobalTransform(Home)
            Sleep(Max(SearchSeconds, 0.1))
```
It remembers the transform before moving and writes it back when `Chase` returns. This version goes back instantly.

## Anti-patterns
- Expecting it to avoid walls or steps: the code does not check for them. To handle obstacles, test the move first with `FindSweepHits` (section 4 of [Constraints and workarounds of standard Scene Graph components / APIs](../02_SceneGraphDesign/SceneGraphApiConstraints.md)). There is also [FindPath](../02_SceneGraphDesign/NavigationFindPath.md), which is `@experimental` in v44.00.
- Using it as is on stacked floors: it does not follow height, and distances ignore height, so someone on the floor right above or below counts as near.
- Expecting something to happen on contact: the sample contains no effect for catching the target.

`GetPlayers()` is called on every search, so late joiners become candidates from the next search without a join event. The loops run from `OnSimulate` and stop when the component's simulation ends.

## Related
- [Same-frame order and Sleep](../01_VerseLanguage/FrameTimingAndSleep.md)
- [Attach things to a player](../02_SceneGraphDesign/PlayerEntity.md)
- [Patrol a route of points](PatrolRoute.md)
- [Return fallen players to where they last stood](FallReset.md)
