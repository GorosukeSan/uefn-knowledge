# spot_light_component

> Summary: A light that shines in a cone from one point. Use it for flashlights, stage lights and searchlights.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Choose it when the lit area itself should be clear to see. To brighten everything around, [sphere_light_component](../sphere_light_component/README.md) fits better.

## How to use it
This searchlight narrows and turns red when it finds someone, and goes back when it loses them.

(type-checked, v44.10)
```verse
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Put this on the same entity as spot_light_component
searchlight_component<public> := class<final_super>(component):

    @editable
    LockedAngleDegrees:float = 12.0

    # Signaled by the guard's logic
    Found<public>:event() = event(){}
    Lost<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[spot_light_component]):
            NormalInner := Light.InnerConeAngleDegrees
            NormalOuter := Light.OuterConeAngleDegrees
            NormalColor := Light.ColorFilter
            # Restores the light even if it ends while locked on
            defer:
                set Light.InnerConeAngleDegrees = NormalInner
                set Light.OuterConeAngleDegrees = NormalOuter
                set Light.ColorFilter = NormalColor
            loop:
                Found.Await()
                set Light.InnerConeAngleDegrees = LockedAngleDegrees * 0.8
                set Light.OuterConeAngleDegrees = LockedAngleDegrees
                set Light.ColorFilter = NamedColors.Red
                Lost.Await()
                set Light.InnerConeAngleDegrees = NormalInner
                set Light.OuterConeAngleDegrees = NormalOuter
                set Light.ColorFilter = NormalColor
```

### The two angles
Inside the inner cone (`InnerConeAngleDegrees`) the light is at full brightness, and it fades toward the outer cone (`OuterConeAngleDegrees`). Close together they give the sharp edge of a stage light, and far apart a soft one. That is why the searchlight keeps the inner angle at 80% of the outer.

## Behavior and notes
- According to the digest, the inner angle is clamped to 0–80 degrees and the outer to 1–80. For anything wider, use another kind of light.
- `AttenuationRadius` is how far the light reaches, and larger values cost more. Wrap the value, as in `option{1500.0}`.
- The visible cone does not detect anything. To find who is lit, work out the angle and distance yourself ([building an enemy's sight](../../../uefn/02_SceneGraphDesign/CustomNpcPerception.md)).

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
| Field | Type | Description |
| --- | --- | --- |
| `Intensity` | `float` | Brightness (candela). |
| `InnerConeAngleDegrees` | `float` | Angle of the full-brightness area. |
| `OuterConeAngleDegrees` | `float` | Angle of the whole lit area. |
| `AttenuationRadius` | `?float` | How far the light reaches (cm). |
| `SourceRadius` | `float` | Radius of the light source (cm). |

## Related
- [light_component](../light_component/README.md)
- [learn: setting up a spot light](https://learn.gorosuke.net/en/component-docs/light/spot-light-component/)
