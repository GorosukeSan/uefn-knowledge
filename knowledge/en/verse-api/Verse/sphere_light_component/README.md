# sphere_light_component

> Summary: A `sphere_light_component` emits light in all directions into the scene from a spherical source shape with a specified radius. A radius of 0 makes it a point light. You can use these to simulate any kind of light sources that emit in all directions, such as a light bulb.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A `sphere_light_component` emits light in all directions into the scene from a spherical source shape with a specified radius. A radius of 0 makes it a point light. You can use these
# to simulate any kind of light sources that emit in all directions, such as a light bulb.
sphere_light_component<native><public> := class<final>(light_component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | Set the visible light intensity emitted in SI unit Candela. Specified before ColorFilter (which multiplies each color component after the intensity calculation |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance |
| `SourceRadius` | `var SourceRadius<public>:float = external {}` | Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default of sphere_light_component → Disable` → `default=on afterDisable=off`
