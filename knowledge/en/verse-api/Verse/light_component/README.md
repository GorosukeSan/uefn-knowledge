# light_component

> Summary: The part shared by all Scene Graph lights. It turns any kind of light on or off and changes its color.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Get lights by this type to control different kinds together, for example to black out a room or turn everything red in an alarm. You cannot add this type itself to an entity. Place one of these instead.

| Type | Light |
| --- | --- |
| [sphere_light_component](../sphere_light_component/README.md) | In all directions, like a bulb |
| [capsule_light_component](../capsule_light_component/README.md) | From a long source, like a fluorescent tube |
| [spot_light_component](../spot_light_component/README.md) | In a cone, like a flashlight |
| [rect_light_component](../rect_light_component/README.md) | From a rectangle, like a screen or window |
| [directional_light_component](../directional_light_component/README.md) | The same direction everywhere, like the sun |

## How to use it
This turns off every light under a room's entity, then turns them back on in an alarm color.

(type-checked, v44.10)
```verse
using { /Verse.org/Colors }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Put this on the entity that is the parent of the room
room_lights_component<public> := class<final_super>(component):

    @editable
    BlackoutSeconds:float = 2.0

    # Spawn this when something happens
    PlayAlarm<public>()<suspends>:void =
        Lights := for (Light : Entity.FindDescendantComponents(light_component)):
            Light
        for (Light : Lights):
            Light.Disable()
        Sleep(BlackoutSeconds)
        for (Light : Lights):
            set Light.ColorFilter = NamedColors.Red
            Light.Enable()
```

## Behavior and notes
- Brightness (`Intensity`) is not here. To change it, get the light by its own type, such as `spot_light_component`. Only sunlight uses a different name and unit, `Illuminance`.
- `ColorFilter` works like colored glass in front of the light. Deeper colors let less light through, so raise the brightness if a red light looks too dim.
- Set `CastShadows` to `false` for lights that need no shadows. Try it when there are many small decorative lights.
- `Disable` keeps the color and brightness. `Enable` turns the light on with the same settings (v44.00).
- `IsEnabled[]` fails for a light that is not in the scene (v44.00). Do not take a light you have only created as "switched off".

## Declaration
```verse
# Base class for light components in the SceneGraph.
# 
# Dependencies:
# * `transform_component` on the entity positions the light.
# 
# Examples of components implementing `light_component`:
# * `directional_light_component`
# * `capsule_light_component`
# * `sphere_light_component`
# * `rect_light_component`
# * `spot_light_component`
light_component<native><public> := class<abstract><final_super><epic_internal>(component, enableable):
    # Whether the light should cast any shadows.
    var CastShadows<public>:logic = external {}

    # Set the filter color of the light. This acts as a colored filter in front of the light source. Note that this can change the light's effective intensity. In normalized range 0-1.
    var ColorFilter<public>:color = external {}

    # Multiplier on specular highlights. Can be used to artistically remove highlights mimicking polarizing filters or photo touch up. Any value besides 1.0 is not physical. 0.0 means no specular contribution from this light.
    var SpecularScale<public>:float = external {}

    # Multiplier on diffuse lighting. Any value besides 1.0 is not physical. 0.0 means no diffuse contribution from this light.
    var DiffuseScale<public>:float = external {}

    # Enables rendering of this light.
    Enable<native><override>():void

    # Disables rendering of this light.
    Disable<native><override>():void

    # Succeeds if the component is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ColorFilter` | `color` | The color of the light. |
| `CastShadows` | `logic` | Whether it casts shadows. |
| `DiffuseScale` | `float` | Multiplier for the light on surfaces. 1 is natural. |
| `SpecularScale` | `float` | Multiplier for highlights on shiny surfaces. 0 removes them. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` / `Disable` | Turns it on or off. Calling it again changes nothing. |
| `IsEnabled` | Succeeds while it is on. |

## Related
- [Blinking light](../../../uefn/06_Samples/BlinkingLight.md)
- [Lighting and quality levels](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
