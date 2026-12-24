# collision_box

> Summary: A box to pass to collision queries. It checks areas such as rooms or grid cells whose sides differ in length.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it to check whether a grid cell is free in a building game, or to collect everything in a room.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Succeeds when the cell is free. Context can be any entity in the same scene
IsCellFree<public>(Context:entity, CellCenter:vector3, CellSize:float)<transacts><decides>:void =
    # Slightly smaller, so things in the next cell do not touch it
    HalfSize := CellSize / 2.0 - 2.0
    Cell := collision_box{Extents := vector3{Forward := HalfSize, Left := HalfSize, Up := HalfSize}}
    Occupants := for (Hit : Context.FindOverlapHits(transform{Translation := CellCenter}, Cell)):
        Hit
    Occupants.Length = 0
```

## Behavior and notes
- `Extents` is not the full size but the length from the center to each face. For a box 2 m wide, pass 100. In v44.00 a target 50 cm from the center was reached by a box of 60 but not by one of 40.
- A cell on the floor also finds the floor. Raise the box a little or filter the results.
- StaticMesh actors placed directly in the level are not found ([Scene Graph constraints](../../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)). Build walls you want to detect as entity meshes.

## Declaration
```verse
# An axis-aligned collision box.
collision_box<native><public> := class(collision_element):
    var Extents<public>:(/Verse.org/SpatialMath:)vector3
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Extents` | `vector3` | Length from the center to each face (cm), half the full size. |

## Related
- [collision_sphere](../collision_sphere/README.md)
- [Collision rules](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
