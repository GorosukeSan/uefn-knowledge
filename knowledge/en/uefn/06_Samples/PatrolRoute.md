# Patrol a route of points

> Summary: Use this when a guard or platform should visit placed points in order. There can be any number of points, and you choose whether it turns back at the end or goes around in a circle.
> Applies to: UEFN v44.10

## Problem / Background
Typing every movement as numbers makes a route hard to picture and hard to change. Placing the points as entities lets you edit the route in the editor.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# What to do after the last point
patrol_end_mode<public> := enum:
    # Go back the same way
    TurnBack
    # Head for the first point and go around
    Circle

# Marker to attach to the entity of each point
patrol_point_component<public> := class<final_super>(component):
    # Visited in ascending order
    @editable
    Order<public>:int = 0

# Attach to the parent entity. Place the mover and the points directly under it
patrol_route_component<public> := class<final_super>(component):
    @editable
    EndMode:patrol_end_mode = patrol_end_mode.TurnBack

    # Distance covered per second (cm)
    @editable
    MoveSpeed:float = 200.0

    # Seconds to wait at each point
    @editable
    WaitSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        Points := GetPoints()
        if (Mover := FindMover[], Points.Length > 0):
            # The place where you put the mover is the first stop
            Start := Mover.Entity.GetLocalTransform().Translation
            Stops := array{Start} + Points
            Mover.SetKeyframes(MakeKeyframes(MakeLap(Stops)), loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("patrol_route: no mover or no points directly below")

    # Find one mover among the direct children
    FindMover()<transacts><decides>:keyframed_movement_component =
        Movers := for (Child : Entity.GetEntities(), Mover := Child.GetComponent[keyframed_movement_component]):
            Mover
        Movers[0]

    # Positions of the points directly below, in ascending Order
    GetPoints()<transacts>:[]vector3 =
        Points := for (Child : Entity.GetEntities(), Point := Child.GetComponent[patrol_point_component]):
            Point
        for (Point : SortBy(Points, IsEarlier)):
            Point.Entity.GetLocalTransform().Translation

    IsEarlier(Left:patrol_point_component, Right:patrol_point_component)<computes><decides>:void =
        Left.Order < Right.Order

    # Stops of one lap. After the last one it returns to the first
    MakeLap(Stops:[]vector3):[]vector3 =
        case (EndMode):
            patrol_end_mode.Circle => Stops
            patrol_end_mode.TurnBack => Stops + MakeWayBack(Stops)

    # In reverse order, without both ends
    MakeWayBack(Stops:[]vector3):[]vector3 =
        for (Step := 1..Stops.Length - 2, Stop := Stops[Stops.Length - 1 - Step]):
            Stop

    MakeKeyframes(Lap:[]vector3):[]keyframed_movement_delta =
        Speed := Max(MoveSpeed, 1.0)
        Pairs := for (Index -> From : Lap, To := Lap[Index + 1] or Lap[0]):
            array:
                MakeStep(To - From, Distance(From, To) / Speed)
                MakeStep(vector3{}, Max(WaitSeconds, 0.0))
        Concatenate(Pairs)

    MakeStep(Move:vector3, Seconds:float):keyframed_movement_delta =
        # Scale is the amount added, so use 0
        Delta := transform:
            Translation := Move
            Scale := vector3{}
        keyframed_movement_delta{Transform := Delta, Duration := Seconds}
```

### How it flows
1. `patrol_route_component` on the parent collects the mover and the points from its direct children.
2. The place where you put the mover is the first stop, followed by the points sorted by `Order`.
3. It builds the list of stops for one lap according to `EndMode`.
4. It turns the differences between stops into keyframes with waits in between, and plays them in a loop.

[A platform that moves back and forth](MovingPlatform.md) goes back and forth between two places from a single offset. This one takes any number of points, and you position them by eye in the editor. Choose MovingPlatform when two places are enough, and this one when the route has corners.

### Explanation
#### Put the points beside the mover, not under it
```
Route (patrol_route_component)
├─ Mover (mesh_component, keyframed_movement_component)
├─ Point (patrol_point_component)  Order = 1
├─ Point (patrol_point_component)  Order = 2
└─ Point (patrol_point_component)  Order = 3
```
Points placed under the mover would move along with it. As siblings under the same parent, they stay where they are. `GetLocalTransform()` is relative to the parent for both, so the positions can be subtracted directly.

The points are child entities rather than an `@editable` array so that you can fix the route just by moving or duplicating them in the editor ([Using child entities as configuration data](../02_SceneGraphDesign/ChildEntitiesAsData.md)).

#### Decide the order with Order
```verse
        for (Point : SortBy(Points, IsEarlier)):
            Point.Entity.GetLocalTransform().Translation
```
The digest says nothing about the order `GetEntities()` returns, so the code sorts by `Order` instead of relying on it. `for` returns an array of its body values, so the sorted result becomes the array of positions as is.

#### Turning back only adds the stops of the way back
```verse
        case (EndMode):
            patrol_end_mode.Circle => Stops
            patrol_end_mode.TurnBack => Stops + MakeWayBack(Stops)
```
Both modes become "a list that returns to its head after the last stop" and go to the same `MakeKeyframes`. Only the contents of the list differ. With stops A, B, C and D:

| `EndMode` | Stops in one lap |
|---|---|
| `Circle` | A → B → C → D → (to A) |
| `TurnBack` | A → B → C → D → C → B → (to A) |

`MakeWayBack` leaves out both ends so that the same stop is not listed twice in a row, which would double the wait there. With two stops the way back is empty, and the mover goes back and forth between A and B.

The waits are also why it does not use `pingpong_keyframed_movement_playback_mode`. Playing a "move, wait" list in reverse waits twice at the last stop and leaves the first stop without waiting.

#### Get the seconds of each segment from the speed
```verse
        Pairs := for (Index -> From : Lap, To := Lap[Index + 1] or Lap[0]):
            array:
                MakeStep(To - From, Distance(From, To) / Speed)
                MakeStep(vector3{}, Max(WaitSeconds, 0.0))
        Concatenate(Pairs)
```
The gaps between points vary, so a fixed duration would make long segments faster. Dividing the distance by `Speed` gives every segment the same speed. `Lap[Index + 1]` fails at the last stop, so `or Lap[0]` connects it to the head.

Each stop produces two keyframes, a move and a wait, so the `for` returns an array of arrays, and `Concatenate` joins them into one. All the movements add up to zero, so the lap is built to end where it started.

The lower limit on `Speed` avoids dividing by zero when `MoveSpeed` is 0.

#### Write zero for Scale
`Scale` in a keyframe is the amount added. The default in `transform` is 1, so leaving it out makes the mover grow on every segment. `MakeStep` keeps this in one place (section 6 of [Constraints and workarounds of standard Scene Graph components / APIs](../02_SceneGraphDesign/SceneGraphApiConstraints.md)).

### How to place it
1. Create an empty entity (for example `Route`) and add `patrol_route_component`. You can rotate it, but leave its scale at 1. At a scale of 2 the mover also goes twice as fast.
2. Directly under it, place the entity to move and add `mesh_component` and `keyframed_movement_component`. This is the first stop.
3. Also directly under it, place an empty entity for each further stop and add `patrol_point_component`.
4. Set `Order` on the points in visiting order. Using 10, 20, 30 leaves room to insert points later.
5. Set `EndMode`, `MoveSpeed` and `WaitSeconds`.

### Variations
#### Slow down near each point
Add `Easing` to the last line of `MakeStep`. Each segment starts and ends slowly, and its duration stays the same.

```verse
        keyframed_movement_delta{Transform := Delta, Duration := Seconds, Easing := ease_in_out_cubic_bezier_easing_function{}}
```

#### Stop it from another mechanism
Add this to `patrol_route_component` and call it from outside. `Play()` after `Pause()` resumes from where it stopped.

```verse
    SetMoving<public>(Moving:logic):void =
        if (Mover := FindMover[]):
            if (Moving?):
                Mover.Play()
            else:
                Mover.Pause()
```
The inner `if` is separate so that `else` only means "pause". Merged into one, a missing mover would also reach the `else`.

#### Chase a player when one is found
The chasing movement is in [Chase the nearest player](ChasePlayer.md). Do not run `keyframed_movement_component` playback and `SetGlobalTransform` on the same entity at the same time; switch which one moves it.

## Accuracy
The mover stops within about the distance it covers in 1/30 of a second from each point (about 20 cm when `MoveSpeed` is 600).

## Anti-patterns
- Moving the points during play: they are read once at the start, so the route does not change.
- Putting two movers under one route: only the first one found directly under it moves. Duplicate the whole `Route` instead.
- Leaving out a point at a corner: movement is a straight line between stops, does not turn the mover, and does not avoid walls.
- Detecting hits through collision events: in v43.10 / v44.00, an entity moved by keyframes does not raise them ([Perception API](../02_SceneGraphDesign/PerceptionApi.md)).

The route keeps nothing per player, so joining, leaving and respawning need no handling.

## Related
- [A platform that moves back and forth](MovingPlatform.md)
- [Child entities as data](../02_SceneGraphDesign/ChildEntitiesAsData.md)
- [keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)
- [Chase the nearest player](ChasePlayer.md)
