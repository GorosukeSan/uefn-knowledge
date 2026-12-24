# rect_light_component

> Summary: A light that shines from a rectangle. Use it for light sources with a wide surface, such as monitors, windows and ceiling panels.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Placed in front of a screen with a glowing material, it makes the light of the screen spread into the room. Match `SourceWidth` and `SourceHeight` to the mesh of the screen.

## How to use it
This monitor has a light the size of its screen, which brightens gradually when switched on.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Put this on the same entity as rect_light_component
monitor_light_component<public> := class<final_super>(component):

    @editable
    ScreenWidthCentimeters:float = 160.0

    @editable
    ScreenHeightCentimeters:float = 90.0

    @editable
    WarmUpSeconds:float = 0.5

    # The light is on from the start, so begin with it off
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Light := Entity.GetComponent[rect_light_component]):
            Light.Disable()

    # Spawn this when the monitor is switched on
    TurnOn<public>()<suspends>:void =
        if (Light := Entity.GetComponent[rect_light_component]):
            FullIntensity := Light.Intensity
            set Light.SourceWidth = ScreenWidthCentimeters
            set Light.SourceHeight = ScreenHeightCentimeters
            set Light.Intensity = 0.0
            Light.Enable()
            Steps := 10
            for (Step := 1..Steps):
                Sleep(WarmUpSeconds / (Steps * 1.0))
                set Light.Intensity = FullIntensity * (Step * 1.0) / (Steps * 1.0)
```

## Behavior and notes
- It is on as soon as it is added. To start dark, call `Disable` in `OnBeginSimulation` as above.
- Limit light spilling sideways with `BarnDoorAngleDegrees` and `BarnDoorLength`. They work like the flaps on the edges of a stage light, setting their angle and length.
- Do not call `TurnOn` again before the light is fully on. It would remember the dim value on the way as the original brightness.
- Shadows can break if the rectangle cuts into something that casts shadows. Place it slightly in front of the monitor's mesh.
- This component adds the light that spreads around. Make the glowing screen itself with the mesh's material.

## Declaration
```verse
# A `rect_light_component` emits light into the scene from a rectangular plane with a specified width and height. You can use these
# to simulate any kind of light sources that have rectangular areas, such as televisions or monitor screens, overhead lighting
# fixtures, or wall sconces.
rect_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence, in centimeters. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # The width of the light source rect, in centimeters. Note that light source shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceWidth<public>:float = external {}

    # The height of the light source rect, in centimeters. Note that light source's shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceHeight<public>:float = external {}

    # The angle of the barn door in degrees attached to the light source rect. Clamped between 0.0 and 90.0 degrees.
    var BarnDoorAngleDegrees<public>:float = external {}

    # The length of the barn door attached to the light source rect, in centimeters.
    var BarnDoorLength<public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Intensity` | `float` | Brightness (candela). |
| `SourceWidth` / `SourceHeight` | `float` | Width and height of the light source (cm). |
| `BarnDoorAngleDegrees` | `float` | Angle of the barn doors (0 to 90 degrees). |
| `BarnDoorLength` | `float` | Length of the barn doors (cm). |
| `AttenuationRadius` | `?float` | How far the light reaches (cm). Larger costs more. |

## Related
- [light_component](../light_component/README.md)
- [learn: light from a surface](https://learn.gorosuke.net/en/component-docs/light/rect-light-component/)
