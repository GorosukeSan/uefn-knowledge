# spot_light_component

> Summary: A `spot_light_component` emits light from a single point in a cone shape. The shape of the light is defined by two cones: the `InnerConeAngleDegrees` and `OuterConeAngleDegrees`. Within the `InnerConeAngleDegrees` the light achieves full brightness. As you go from the extent of the inner radius to the extents of the `OuterConeAngleDegrees` a falloff takes place, creating a penumbra, or softening around the `spot_light_component`'s disc of illumination. The Radius of the light defines the length of the cones. More simply, this will work like a flash light or stage can light.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# A `spot_light_component` emits light from a single point in a cone shape. The shape of the light is defined by two cones: the `InnerConeAngleDegrees`
# and `OuterConeAngleDegrees`. Within the `InnerConeAngleDegrees` the light achieves full brightness. As you go from the extent of the inner radius to the
# extents of the `OuterConeAngleDegrees` a falloff takes place, creating a penumbra, or softening around the `spot_light_component`'s disc of
# illumination. The Radius of the light defines the length of the cones. More simply, this will work like a flash light or stage can light.
spot_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}

    # The light's inner cone shaped angle in degrees. Clamped between 0.0 and 80.0.
    var InnerConeAngleDegrees<public>:float = external {}

    # The light's outer cone shaped angle in degrees. Clamped between 1.0 and 80.0.
    var OuterConeAngleDegrees<public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Intensity` | `var Intensity<public>:float = external {}` | Set the visible light intensity emitted in SI unit Candela. Specified before ColorFilter (which multiplies each color component after the intensity calculation |
| `AttenuationRadius` | `var AttenuationRadius<public>:?float = external {}` | The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance |
| `SourceRadius` | `var SourceRadius<public>:float = external {}` | Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts. |
| `InnerConeAngleDegrees` | `var InnerConeAngleDegrees<public>:float = external {}` | The light's inner cone shaped angle in degrees. Clamped between 0.0 and 80.0. |
| `OuterConeAngleDegrees` | `var OuterConeAngleDegrees<public>:float = external {}` | The light's outer cone shaped angle in degrees. Clamped between 1.0 and 80.0. |

## Example
```verse
using { /Verse.org/SceneGraph }

Narrow(L:spot_light_component):void =
    set L.InnerConeAngleDegrees = 10.0
    set L.OuterConeAngleDegrees = 25.0
    set L.AttenuationRadius = option{800.0}
```
