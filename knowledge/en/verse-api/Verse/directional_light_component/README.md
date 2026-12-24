# directional_light_component

> Summary: A light that comes from the same direction everywhere, like the sun or moon.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it to light a whole outdoor scene. Its position makes no difference, and all shadows are parallel. To light only a room, use one with a range, such as [spot_light_component](../spot_light_component/README.md).

## How to use it
This gradually weakens the sunlight and adds red until evening.

(type-checked, v44.10)
```verse
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Put this on the same entity as directional_light_component
sunset_component<public> := class<final_super>(component):

    @editable
    SunsetSeconds:float = 60.0

    # Evening brightness, as a fraction of daytime
    @editable
    EveningRate:float = 0.2

    # Spawn this to begin the sunset
    PlaySunset<public>()<suspends>:void =
        if (Sun := Entity.GetComponent[directional_light_component]):
            DayIlluminance := Sun.Illuminance
            StartTime := GetSimulationElapsedTime()
            var Progress:float = 0.0
            loop:
                set Progress = Min(1.0, (GetSimulationElapsedTime() - StartTime) / SunsetSeconds)
                set Sun.Illuminance = DayIlluminance * Lerp(1.0, EveningRate, Progress)
                set Sun.ColorFilter = color{R := 1.0, G := Lerp(1.0, 0.5, Progress), B := Lerp(1.0, 0.2, Progress)}
                if (Progress >= 1.0):
                    break
                Sleep(0.1)
```

## Behavior and notes
- Brightness is `Illuminance`, in lux, not `Intensity`. Copying a number from another light does not give the same brightness.
- `SourceAngleDegrees` is the apparent size of the source from the ground. The default of 0.5357 degrees matches the sun, and larger values soften the edges of shadows.
- If the level's own sun is on as well, shadows fall in two directions, so decide on one of them.

## Declaration
```verse
# A `directional_light_component` simulates light that is being emitted from a source that is infinitely far away. This means that all shadows cast by this light will be parallel, making this the ideal choice for simulating sunlight.
directional_light_component<native><public> := class<final>(light_component):
    # Intensity of the light hitting the surface. In Lux (Lumen per square meter).
    var Illuminance<public>:float = external {}

    # Angle subtended by light source in degrees (also known as angular diameter). Defaults to 0.5357 which is the angle for our sun.
    var SourceAngleDegrees<public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Illuminance` | `float` | Brightness on the lit surface (lux). |
| `SourceAngleDegrees` | `float` | Apparent size of the source (degrees, default 0.5357). |

## Related
- [light_component](../light_component/README.md)
- [Lighting and quality levels](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
- [learn: setting up sunlight](https://learn.gorosuke.net/en/component-docs/light/directional-light-component/)
