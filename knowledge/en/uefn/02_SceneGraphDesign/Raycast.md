# Casting a ray (using and configuring FindSweepHits)

> Summary: How to shoot a line to find out what a player is looking at or where a shot would land. Covers which settings work, which do not, and how to filter what you hit.
> Applies to: UEFN v44.10

## Problem / Background
UEFN has no dedicated raycast function (as of v44.10). Instead, pass `collision_point{}`, a point with no size, to `FindSweepHits`, which moves a shape and reports what it would hit. The path of the point is your ray.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Casts a line and returns the nearest hit. Fails when nothing is hit
# Leaves out hits within MinDistance, and Ignored with their descendants
(Caster:entity).Raycast<public>(Start:vector3, Displacement:vector3, MinDistance:float, Ignored:[]entity)<transacts><decides>:sweep_hit =
    StartTransform := transform{Translation := Start}
    Hits := for:
        Hit : Caster.FindSweepHits(Displacement, StartTransform, collision_point{})
        Hit.SourceHitDistance > MinDistance
        Target := Hit.TargetMeshHandle.GetEntity[]
        not Target.IsPartOfAny[Ignored]
    do:
        Hit
    # Sorted nearest first, so the first one left is the nearest
    Hits[0]

# Succeeds when this entity or one of its ancestors is in Roots
(Target:entity).IsPartOfAny<public>(Roots:[]entity)<transacts><decides>:void =
    if (not Roots.Find[Target]):
        Parent := Target.GetParent[]
        Parent.IsPartOfAny[Roots]

# Attach to an entity with a small mesh. Moves to the spot the first player is looking at
aim_marker_component<public> := class<final_super>(component):
    @editable
    MaxDistanceCentimeters:float = 5000.0

    @editable
    CheckSeconds:float = 0.2

    OnSimulate<override>()<suspends>:void =
        # Keep the marker itself from being hit by rays or people
        if (Marker := Entity.GetComponent[mesh_component]):
            set Marker.Queryable = false
        loop:
            if (Hit := FindAim[]):
                Print("Distance: {Hit.SourceHitDistance} cm")
                MoveMarker(Hit.ContactPosition, Hit.ContactNormal)
            Sleep(CheckSeconds)

    FindAim()<transacts><decides>:sweep_hit =
        Player := Entity.GetPlayspaceForEntity[].GetPlayers()[0]
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Body := Character.GetEntity[]
        View := Character.GetGlobalViewTransform()
        Forward := View.Rotation.GetForwardAxis()
        # Leave out anything between the view point and the character
        ToBody := Body.GetGlobalTransform().Translation - View.Translation
        BodyDistance := Max(0.0, DotProduct(ToBody, Forward))
        # Held items are descendants of the player, so pass both the body and the player
        Entity.Raycast[View.Translation, Forward * MaxDistanceCentimeters, BodyDistance, array{Body, Player}]

    # Move it slightly along the normal so it does not sink into the surface
    MoveMarker(Position:vector3, Normal:vector3):void =
        var NewTransform:transform = Entity.GetGlobalTransform()
        set NewTransform.Translation = Position + Normal * 5.0
        Entity.SetGlobalTransform(NewTransform)
```

`Raycast` shoots a line and returns the nearest hit. `aim_marker_component` uses it to move a marker to the spot a player is looking at. When nothing is hit, the marker stays where it was.

To use `Raycast` on its own, copy `IsPartOfAny` along with it, since `Raycast` calls it. When you cast from an entity, put that entity in `Ignored`, or the ray may hit it.

To ignore only characters, see "Filtering what you hit". To stop in front of a wall, see "Stopping in front of a wall".

You can read these values from the returned `sweep_hit`.

| What you want | What to read |
|---|---|
| What was hit | `TargetMeshHandle.GetEntity[]` |
| Where it was hit (world) | `ContactPosition` |
| The outward normal of the surface | `ContactNormal` |
| Distance from the start (cm) | `SourceHitDistance` |

### How to place it
1. Place an entity with a small mesh, such as a `sphere`, in the level.
2. Attach `aim_marker_component` to it.
3. Set how far to check with MaxDistanceCentimeters.

### Settings
The usual trace settings, choosing targets by channel or profile, have no effect. What you can change is the shape and direction of the ray, and `Queryable` on the target.

#### Settings that work
| Setting | Effect |
|---|---|
| First argument (displacement) | The length and direction of the line. Pass the difference from the start in cm, not the destination |
| `Translation` of the second argument | The start of the line |
| Shape in the third argument | `collision_point{}` is a thin line; `collision_sphere{Radius := 20.0}` makes a thick ray |
| `Queryable` on the target's mesh | Set to false, it is no longer hit |

No length limit was found. A cube 2000 m away was still hit.

#### Settings that do not work
| Setting | Result |
|---|---|
| `CollisionProfile` on the shape you cast | The same targets were hit with `DynamicIgnoreAll` and with a custom profile that ignores only the character channel. A sphere of radius 20 cm behaved the same |
| `Collidable` on the target | Still hit when false |
| `Visible` on the target | Still hit when false |
| `CollisionProfile` on the target | Still hit even when it ignores everything |

To keep something out of your rays, set its `Queryable` to false. People then pass through it too, and its enter and exit events stop ([Making an invisible wall](MeshCollision.md)).

### Filtering what you hit
There is no setting for "ignore characters" or "ignore myself", so filter the results with conditions in the `for`.

| What to drop or keep | Condition to add to the `for` |
|---|---|
| Drop yourself | `Target <> Entity` |
| Drop characters | `not Target.GetComponent[possessable_component].Agent?` |
| Drop characters and the items they hold | `not Target.IsCharacterPart[]` (function in the sample below) |
| Keep only things with a tag | `Target.ContainsTag[wall_tag]` |
| Keep only things with a component | `Target.GetComponent[wall_component]` |

`Target` is the entity taken from `Hit.TargetMeshHandle.GetEntity[]`. Replace `wall_tag` and `wall_component` with your own types.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Succeeds when E or an ancestor is a character or a player. This covers held items too
(E:entity).IsCharacterPart<public>()<transacts><decides>:void =
    if:
        not agent[E]
        not E.GetComponent[possessable_component].Agent?
    then:
        Parent := E.GetParent[]
        Parent.IsCharacterPart[]

# Returns the nearest thing straight ahead that is not a character or a held item
(Caster:entity).FindObstacleAhead<public>(Length:float)<transacts><decides>:sweep_hit =
    Here := Caster.GetGlobalTransform()
    Ahead := Here.Rotation.GetForwardAxis() * Length
    Obstacles := for:
        Hit : Caster.FindSweepHits(Ahead, transform{Translation := Here.Translation}, collision_point{})
        Target := Hit.TargetMeshHandle.GetEntity[]
        Target <> Caster
        not Target.IsCharacterPart[]
    do:
        Hit
    Obstacles[0]

# Moves ahead by Length. If something is in the way, stops Gap short of it
(Mover:entity).MoveAhead<public>(Length:float, Gap:float):void =
    var MoveLength:float = Length
    # Look Gap farther than the place to stop
    if (Obstacle := Mover.FindObstacleAhead[Length + Gap]):
        # Stay put when it is already too close
        set MoveLength = Max(0.0, Obstacle.SourceHitDistance - Gap)
    var NewTransform:transform = Mover.GetGlobalTransform()
    set NewTransform.Translation = NewTransform.Translation + NewTransform.Rotation.GetForwardAxis() * MoveLength
    Mover.SetGlobalTransform(NewTransform)
```

To cast straight ahead of an entity, multiply `Rotation.GetForwardAxis()` by the length as shown here.

An item held in the hand is hit as an entity of its own, separate from the character. Walking up its parents leads to the player's entity, not the character's. To leave out one person together with what they hold, pass both the character and the player to `IsPartOfAny`, as the first sample does.

### Stopping in front of a wall
To stop an entity you move yourself in front of a wall, use `MoveAhead` from the sample above. It checks the way ahead first, then moves only as far as `SourceHitDistance` minus `Gap`. Characters are filtered out, so it does not stop in front of people.

The ray starts at the entity's origin, so pass a `Gap` slightly larger than the length from the origin to the front face. For a cube 100 cm on a side, about 60.0 works.

- If its children have meshes too, replace `Target <> Caster` with `not Target.IsPartOfAny[array{Caster}]`, using the function from the first sample.
- The line is thin, so it misses a wall that only the edge of the body would touch. For something wide, check with a `collision_sphere` instead. `SourceHitDistance` then gets shorter by the radius, so subtract the radius from `Gap` too: about 20.0 for a 100 cm cube with a sphere of radius 40 cm. Keep the radius smaller than the height of the origin above the floor, so the sphere does not touch the floor.
- If the entity's origin is inside something, such as a mesh used as a detection zone, the hit distance is 0 and `MoveAhead` does not move. To ignore it and move on, add `Hit.SourceHitDistance > 0.0` to the `for` in `FindObstacleAhead`.

## Anti-patterns
- **Assuming the ray stops at the first wall.** The results contain everything along the way, nearest first. If you only want the nearest, filter first and then take the first one.
- **Forgetting about a start point inside something.** That object is returned with distance 0, and its `ContactNormal` is the reverse of the cast direction, not the direction of a surface. Pass 0.0 as `MinDistance` to the sample's `Raycast` to skip it. Pass -1.0 if a start buried in a wall should count as blocked.
- **Expecting to hit static meshes placed directly in the level.** The ray passes through them (v43.10). The grid floor that comes with the island was not hit either (v44.10). Build walls and floors you need to hit as entities or creative_props. If you cannot replace them, see item 12 of [Constraints and workarounds of standard Scene Graph components / APIs](SceneGraphApiConstraints.md).
- **Casting many rays without checking the cost.** It depends on both the number of rays and how many things each one hits. In an edit session with one player and lines about 20 m long, 300 rays per frame that each hit one thing barely changed the frame interval (33.4 to 34.7 ms). With eight hits per ray, 100 rays stretched it to about 43 ms (v44.10; the numbers depend on the PC).
- **Leaving out the shape.** `FindSweepHits(displacement)` moves the entity's own mesh and returns results only up to the first thing that blocks it. Pass a shape to check farther back.
- **Expecting the visible shape of a character to be hit.** A character is hit as an upright capsule, with a radius of about 32 cm and reaching about 75 cm above and below the center of the capsule (v44.00). A line aimed at the top of the head or an outstretched arm misses. To allow near misses, give the ray thickness with a `collision_sphere`. Depending on the island settings, the position of the character's entity is either the center of the capsule or the feet.
- **Reading a sphere's `SourceHitDistance` as the distance to the surface.** It is how far the center of the sphere traveled, so on a head-on hit it is shorter by the radius.

## Related
- [FindSweepHits](../../verse-api/Verse/entity/FindSweepHits.md)
- [sweep_hit](../../verse-api/Verse/sweep_hit/README.md)
- [collision_point](../../verse-api/Verse/collision_point/README.md)
- [collision_profile](../../verse-api/Verse/collision_profile/README.md)
- [Making an invisible wall](MeshCollision.md)
- [Finding out who was hit through a handle](MeshPartHandle.md)
- [Eyes, ears, legs and brain for an NPC without npc_behavior](CustomNpcPerception.md)
- [Constraints and workarounds of standard Scene Graph components / APIs](SceneGraphApiConstraints.md)
