# BasicShapes (module)

> Summary: Boxes, spheres, planes, cones and cylinders that you can spawn from Verse without a mesh of your own. Use them for prototype walls and floors, and for temporary markers.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/BasicShapes`

## When to use it
They are handy placeholders when you want the mechanics running first. All of them inherit from [mesh_component](../../Verse/mesh_component/README.md), so `Visible`, `EntityEnteredEvent` and the rest work as on any mesh.

There is no field for swapping the material (v44.10). For something with a color or pattern, import a mesh into your project. You cannot inherit from these shapes either; to add behavior, put another component on the same `entity`.

| Type | Shape |
| --- | --- |
| `cube` | Box, 100 cm per side |
| `sphere` | Sphere |
| `plane` | Flat plane |
| `cone` | Cone |
| `cylinder` | Cylinder |

## How to use it
This puts up a thin pillar as a marker for a destination.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/BasicShapes }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Stands a single pillar on the given ground position. Can be walked through
pillar_marker_component<public> := class<final_super>(component):
    var Pillar<private>:?entity = false

    # If one is already up, it moves to the new place
    ShowAt<public>(Position:vector3):void =
        Hide()
        NewPillar := entity{}
        # Looks only: nothing collides with it
        Shape := cylinder:
            Entity := NewPillar
            Collidable := false
            Queryable := false
        NewPillar.AddComponents(array{Shape})
        Entity.AddEntities(array{NewPillar})
        PillarTransform := transform:
            # 5 times 100 cm tall. The origin is the center, so raise it by half, 250 cm
            Translation := Position + vector3{Up := 250.0}
            # Thin and tall
            Scale := vector3{Forward := 0.3, Left := 0.3, Up := 5.0}
        NewPillar.SetGlobalTransform(PillarTransform)
        set Pillar = option{NewPillar}

    Hide<public>():void =
        if (Current := Pillar?):
            Current.RemoveFromParent()
        set Pillar = false

    OnEndSimulation<override>():void =
        Hide()
        (super:)OnEndSimulation()
```

The order is: create the `entity`, add the shape, add it to a parent, set the position. Give the shape its `entity` when you create it, as in `Entity := NewPillar`.

To place many of them, see [Spawn entities in a grid](../../../uefn/06_Samples/GridSpawner.md).

## Behavior and notes
With no settings, a shape is visible, solid and found by searches. For markers and decoration, set `Collidable` and `Queryable` to `false` as in the sample.

They do not suit an area that uses `EntityEnteredEvent` to notice people coming in. Their collision is solid, so anyone who tries to enter is pushed out. For such an area, use a mesh of your own with its collision set to Overlap.

A `cube` at scale 1 is 100 cm per side with its origin at the center. The top of a `sphere`, `cylinder` or `cone` is also 50 cm above its origin (v44.10). On a floor, raise it by 50 cm or half of it is buried. Change the size with `Scale` in the `transform`; the collision follows (v43.12). A floor of 4 m by 4 m that is 20 cm thick is a `Scale` of 4, 4 and 0.2.

To search with `FindOverlapHits` or similar right after spawning, wait one frame with `Sleep(0.0)` first.

## Declaration
```verse
# Module import path: /UnrealEngine.com/BasicShapes
BasicShapes<public> := module:
    using {/Verse.org/SceneGraph}
    cube<public> := class<final><public>(mesh_component):
    sphere<public> := class<final><public>(mesh_component):
    plane<public> := class<final><public>(mesh_component):
    cone<public> := class<final><public>(mesh_component):
    cylinder<public> := class<final><public>(mesh_component):
```

## Related
- [Runtime entity construction](../../../uefn/02_SceneGraphDesign/RuntimeEntityConstruction.md)
