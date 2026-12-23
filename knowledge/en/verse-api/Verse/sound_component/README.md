# sound_component

> Summary: sound_component
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
sound_component<native><public> := class<abstract><final_super><epic_internal>(component, enableable):
    @editable
    var<private> AutoPlay<native><public>:logic = external {}

    # Play the sound asset
    Play<native><public>()<predicts>:void

    # Stop the sound asset
    Stop<native><public>()<predicts>:void

    # Enable the sound component.
    Enable<override><native>():void

    # Disable the sound component.
    Disable<override><native>():void

    # Succeeds if the sound component is enabled, fails if it is disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    var<private> Enabled<native><public>:logic = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AutoPlay` `@editable` | `var<private> AutoPlay<native><public>:logic = external {}` |  |
| `Enabled` `@editable` | `var<private> Enabled<native><public>:logic = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Play](Play.md) | Play the sound asset |
| [Stop](Stop.md) | Stop the sound asset |
| [Enable](Enable.md) | Enable the sound component. |
| [Disable](Disable.md) | Disable the sound component. |
| [IsEnabled](IsEnabled.md) | Succeeds if the sound component is enabled, fails if it is disabled. |

## Notes
- Because of `<epic_internal>`, it cannot be inherited directly from user code.

## Example
```verse
using { /Verse.org/SceneGraph }

Describe(S:sound_component):string =
    if (S.Enabled?, S.AutoPlay?) then "enabled + autoplay" else "other"
```
