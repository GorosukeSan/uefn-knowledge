# BasicShapes (/UnrealEngine.com/BasicShapes)

> Summary: Module import path: /UnrealEngine.com/BasicShapes
> Applies to: UEFN v44.10 | Module:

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

## Usage (v43.12)
```verse
using { /UnrealEngine.com/BasicShapes }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

SpawnCube(Parent:entity, At:transform):tuple(entity, cube) =
    E := entity{}
    M := cube{Entity := E}
    E.AddComponents(array{M})
    Parent.AddEntities(array{E})
    E.SetGlobalTransform(At)
    (E, M)
```
- `cube` is 100 cm per side at scale 1 (±50 from the center). Sweep distances and contact points came out according to those dimensions.
- If nothing is done, `Collidable` / `Queryable` / `Visible` are enabled. Overlap / Sweep hit immediately (queried after waiting with `Sleep(0.0)` after spawning).
- Changing scale changes the collision with it (it worked as a 4×0.2×4 floor and a 6×6×0.5 wall).
- It can be spawned with `GetSimulationEntity[]` of creative_device as its parent.
- Because it is `<final>`, it cannot be inherited.
