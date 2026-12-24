# sphere_light_component

> Summary: A light that shines in every direction. Use it for light that spreads from one spot, such as a bulb, a torch or a glowing item.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
If you only switch it on and off, get it as a `light_component` and call `Enable()` and `Disable()`. To change the brightness, get it as a `sphere_light_component`, because `light_component` has no `Intensity`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Random }

# Goes on the same entity as a sphere_light_component. Flickers like a torch
torch_flicker_component<public> := class<final_super>(component):
    # Multiplier at the darkest moment
    @editable
    DarkestRate:float = 0.6

    @editable
    ChangeSeconds:float = 0.12

    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[sphere_light_component]):
            OriginalIntensity := Light.Intensity
            defer:
                set Light.Intensity = OriginalIntensity
            loop:
                set Light.Intensity = OriginalIntensity * GetRandomFloat(DarkestRate, 1.0)
                Sleep(ChangeSeconds)
```

The sample remembers the original brightness and multiplies it. You can change the brightness in the editor without touching the code.

## Behavior and notes
It is on as soon as it is added. If it should start dark, call `Disable()` in `OnBeginSimulation`.

`AttenuationRadius` is what affects performance. According to the digest, the further the light reaches, the more it costs. Limit it to the distance you need. Its type is `?float`, so wrap the value, as in `option{800.0}`.

`SourceRadius` is the size of the glowing sphere, and 0 makes it a point. If the sphere cuts into something that casts shadows, the shadows can look wrong, so keep it small near walls.

The color comes from `ColorFilter` on [light_component](../light_component/README.md). A deeper color looks darker even with the same `Intensity`.

## Declaration
```verse
# A `sphere_light_component` emits light in all directions into the scene from a spherical source shape with a specified radius. A radius of 0 makes it a point light. You can use these
# to simulate any kind of light sources that emit in all directions, such as a light bulb.
sphere_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source shape, in centimeters. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}
```

## Fields
| Field | Description |
| --- | --- |
| `Intensity` | Brightness in candela |
| `AttenuationRadius` | How far the light reaches, in centimeters |
| `SourceRadius` | Radius of the glowing sphere in centimeters. 0 is a point |

## Related
- [Blinking light](../../../uefn/06_Samples/BlinkingLight.md)
