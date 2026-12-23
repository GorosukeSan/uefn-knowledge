# light_component

> Summary: Base class for light components in the SceneGraph.  Dependencies: * `transform_component` on the entity positions the light.  Examples of components implementing `light_component`: * `directional_light_component` * `capsule_light_component` * `sphere_light_component` * `rect_light_component` * `spot_light_component`
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CastShadows` | `var CastShadows<public>:logic = external {}` | Whether the light should cast any shadows. |
| `ColorFilter` | `var ColorFilter<public>:color = external {}` | Set the filter color of the light. This acts as a colored filter in front of the light source. Note that this can change the light's effective intensity. In nor |
| `SpecularScale` | `var SpecularScale<public>:float = external {}` | Multiplier on specular highlights. Can be used to artistically remove highlights mimicking polarizing filters or photo touch up. Any value besides 1.0 is not ph |
| `DiffuseScale` | `var DiffuseScale<public>:float = external {}` | Multiplier on diffuse lighting. Any value besides 1.0 is not physical. 0.0 means no diffuse contribution from this light. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables rendering of this light. |
| [Disable](Disable.md) | Disables rendering of this light. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it's disabled. |

## Notes
- Because of `<epic_internal>`, it cannot be inherited directly from user code.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Colors }

Tint(L:light_component):void =
    set L.ColorFilter = NamedColors.Orange
    set L.CastShadows = false
```
