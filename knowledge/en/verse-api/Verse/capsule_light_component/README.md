# capsule_light_component

> Summary: A light that shines in all directions from a long, thin source, such as a fluorescent or neon tube.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
For a round bulb use [sphere_light_component](../sphere_light_component/README.md), and for a flat surface such as a ceiling panel use [rect_light_component](../rect_light_component/README.md).

## How to use it
This tube flickers a few times before it stays on.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Put this on the same entity as capsule_light_component
fluorescent_tube_component<public> := class<final_super>(component):
    @editable
    TubeLengthCentimeters:float = 120.0

    @editable
    FlickerCount:int = 4

    # The light is on from the start, so begin with it off
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Light := Entity.GetComponent[capsule_light_component]):
            Light.Disable()

    # Spawn this when the switch is turned on
    TurnOn<public>()<suspends>:void =
        if (Light := Entity.GetComponent[capsule_light_component]):
            set Light.SourceLength = TubeLengthCentimeters
            set Light.SourceRadius = 2.0
            for (Index := 1..FlickerCount):
                Light.Enable()
                Sleep(0.05)
                Light.Disable()
                Sleep(0.1)
            Light.Enable()
```

The source stretches along the entity's up direction (Z axis). To mount it sideways on a ceiling, tilt the entity by 90 degrees.

## Behavior and notes
- It is on as soon as it is added. To start dark, call `Disable` in `OnBeginSimulation` as above.
- `SourceLength` and `SourceRadius` are the size of the source itself. With both at 0, the light shines from a single point.
- If the source sinks into something that casts shadows, the shadows can break up. Keep it slightly smaller than the mesh of the tube.
- A larger `AttenuationRadius` costs more. Wrap the value, as in `option{800.0}`.

## Declaration
```verse
# A `capsule_light_component` emits light in all directions into the scene from a capsule shaped source with a specified radius and length. A radius and length of 0 makes it a point light. You can use these
# to simulate any kind of light sources that emit in all directions and need an elongated source shape, such as a long light bulb.
capsule_light_component<native><public> := class<final>(light_component):
    # Set the visible light intensity emitted in SI unit Candela.
    # Specified before ColorFilter (which multiplies each color component after the intensity calculation and can change the effective intensity of the light).
    var Intensity<public>:float = external {}

    # The bounds of the light's visible influence. This clamping of the light's influence is not physically correct but very important for performance,
    # larger lights cost more. The light falloff is based on Inverse Square law. Towards the tail end of the AttenuationRadius,
    # there is an additional smoothing factor to fade out the light contribution to 0 to avoid a hard cutoff.
    var AttenuationRadius<public>:?float = external {}

    # Radius of the source capsule shape in centimeters around the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceRadius<public>:float = external {}

    # Length of the source capsule shape in centimeters along the local Z axis. Note that light shapes which intersect shadow casting geometry can cause shadowing artifacts.
    var SourceLength<public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Intensity` | `float` | Brightness (candela), before `ColorFilter` is applied. |
| `AttenuationRadius` | `?float` | How far the light reaches (cm). |
| `SourceRadius` | `float` | Radius of the source (cm). |
| `SourceLength` | `float` | Length of the source (cm). |

## Related
- [light_component](../light_component/README.md)
- [Blinking light](../../../uefn/06_Samples/BlinkingLight.md)
