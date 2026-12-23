# Water: water bodies, Water Zone, buoyancy and common traps

> Summary: Water is still Experimental in UE6. Water is not rendered without a Water Zone, landscape is not carved without edit layers, and floating objects need PhysicsActor collision to enter the water.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
| Type | Shape | Landscape |
|---|---|---|
| River | Centre line spline | Carves |
| Lake | Closed spline | Carves |
| Ocean | Shore spline | Carves |
| Custom | Centre line with your own mesh | Does not carve |

`AWaterZone` groups the water bodies in its area into one water mesh and passes depth and velocity textures to materials and Niagara. There are also islands (`AWaterBodyIsland`) and exclusion volumes.

| Plugin | Contents |
|---|---|
| Water | Core (Experimental) |
| Buoyancy | New buoyancy computed on the physics thread (Experimental) |
| WaterAdvanced | Shallow water simulation and FFT ocean (uses Niagara Fluids) |
| WaterExtras | Samples, not for shipping |

Water and Buoyancy were **already enabled**, pulled in by Chaos Cloth and Mover (Checked in the editor).

## How to use it
### Placing water
(The behaviour in this section and under Buoyancy is `Checked in the editor`.)

Placing a water body in the editor creates a Water Zone automatically if none exists. With a landscape, a brush and a `Water` edit layer are added too. Python behaves the same.

```python
import unreal

actors = unreal.get_editor_subsystem(unreal.EditorActorSubsystem)
lake = actors.spawn_actor_from_class(unreal.WaterBodyLake, unreal.Vector(0, 0, 0))
component = lake.get_water_body_component()
spline = lake.get_water_spline()   # add points with the SplineComponent functions
info = component.get_water_surface_info_at_location(unreal.Vector(0, 0, 0))
```

Main settings: depth where waves fade, shape dilation (`ShapeDilation`), collision height offset, whether it carves landscape, and the fixed depth used when there is no terrain below (512 by default). A zone is 51200 cm square by default.

### Buoyancy
Add pontoons (float spheres) to a `BuoyancyComponent`. Buoyant force is roughly "submerged volume (cm3) x `BuoyancyCoefficient` (0.1 by default)" and must exceed the weight (kg x 980) for the object to float.

- **Give floating objects `PhysicsActor` (PhysicsBody) collision.** With `BlockAll` (WorldStatic) they never enter the water.
- Pontoons cannot be edited on placed instances; set them in Blueprint defaults and place the actor again.
- Entering and leaving water are reported by component events.

The Buoyancy plugin is a separate system (water density, drag, lift). Do not stack both on one object (an inference).

## How it works
Water bodies carve the landscape as terrain brushes. Water is drawn with a quadtree; the GPU version (`r.Water.WaterMesh.GPUQuadTree`) is off by default. Query the surface with `TryQueryWaterInfoClosestToWorldLocation`, which handles failure (the old function is deprecated since 5.7). UE6 brings no large rework and no 6.0 deprecations.

Useful CVars: `r.Water.Enabled`, `r.Water.FreezeWaves`, `r.Water.OverrideWavesTime`, `r.Water.EnableUnderwaterPostProcess`.

## Pitfalls
The first three are `Checked in the editor`.

- **No Water Zone, no water.** `MAP CHECK` reports it.
- **Landscape outside an edit layer is not carved.** Deleting the `Water` layer removes the carving.
- **Water is excluded from ray tracing by default** (`r.RayTracing.Geometry.Water` = 0), so it is missing from reflections.
- In a level without terrain no brush is created automatically, and warnings ask for a landscape.
- Querying water depth from Niagara is disabled by default (described as unsafe).
- There is no dedicated MCP toolset, and no water component was found for Verse or Scene Graph (unverified).

## Related
- [Landscape](Landscape.md)
- [Niagara](Niagara.md)
- [Chaos](Chaos.md)
