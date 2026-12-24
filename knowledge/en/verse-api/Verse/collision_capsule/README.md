# collision_capsule

> Summary: An upright shape with rounded ends to pass to collision queries. It stands in for a standing person's body.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it to check whether a person can stand at a teleport destination, or whether an enemy fits through a gap. A sphere cannot express height, and the corners of a box catch on walls, so this shape fits a body best.

## How to use it
This takes the position of the feet and checks whether there is room for a person.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

HasRoomForPerson<public>(Context:entity, Feet:vector3)<transacts><decides>:void =
    BodyHeight := 150.0
    # Raised so it does not touch the floor
    Clearance := 10.0
    Body := collision_capsule{Radius := 35.0, Length := BodyHeight}
    Center := transform{Translation := Feet + vector3{Up := Clearance + BodyHeight / 2.0}}
    Blockers := for (Hit : Context.FindOverlapHits(Center, Body)):
        Hit
    Blockers.Length = 0
```

Pass the center, not the feet. Without raising it by half the height, the lower half sinks into the floor.

## Behavior and notes
- Pass the full length, including the rounded ends, as `Length`. Measured in v43.00, the capsule reached half of `Length` up and down from its center. The digest comment in v44.10 still says it is the distance between the centers of the two end caps, which does not match. When checking a tight gap, measure it in the version you use.
- A `Length` shorter than the width does not make it lower than its diameter. With a `Radius` of 40, it is at least a sphere 80 cm high.
- Left out, `Radius` is 50 and `Length` is 100 (v44.00).

## Declaration
```verse
# A collision capsule aligned along the Z axis.
collision_capsule<native><public> := class(collision_element):
    # The radius of the capsule
    var Radius<public>:float = external {}

    # The length of the capsule's cylindrical section (distance between the two end cap centers)
    var Length<public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Radius` | `float` | Radius (cm, default 50). |
| `Length` | `float` | Vertical length including the rounded ends (cm, default 100). |

## Related
- [Teleporting and holding players](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
- [Scene Graph constraints](../../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)
