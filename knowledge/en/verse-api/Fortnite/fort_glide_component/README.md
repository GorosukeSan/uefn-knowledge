# fort_glide_component

> Summary: Component encapsulating a deployable glider providing steerable, speed-limited descent
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a deployable glider providing steerable, speed-limited descent
fort_glide_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `LateralFriction` `@editable` | `var<private> LateralFriction<native><public>:float = external {}` | Horizontal friction applied while gliding, damping lateral drift. |
| `MaxLateralSpeed` `@editable` | `var<private> MaxLateralSpeed<native><public>:float = external {}` | Maximum horizontal speed while gliding, in cm/s. |
| `TerminalVelocity` `@editable` | `var<private> TerminalVelocity<native><public>:float = external {}` | Maximum downward speed while gliding, in cm/s. |
| `GliderRedeploy` `@editable` | `var<private> GliderRedeploy<native><public>:logic = external {}` | If true, the glider can be redeployed mid-air when the character is at a sufficient height. |
| `MinimumDeployHeight` `@editable` | `var<private> MinimumDeployHeight<native><public>:float = external {}` | Minimum height above the ground at which the glider can be deployed, in cm. |
| `AutoDeployHeight` `@editable` | `var<private> AutoDeployHeight<native><public>:float = external {}` | Height above the ground at which the glider deploys automatically, in cm. |
| `EnterGlideEvent` | `EnterGlideEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitGlideEvent` | `ExitGlideEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetLateralFriction](SetLateralFriction.md) |  |
| [SetMaxLateralSpeed](SetMaxLateralSpeed.md) |  |
| [SetTerminalVelocity](SetTerminalVelocity.md) |  |
| [SetGliderRedeploy](SetGliderRedeploy.md) |  |
| [SetMinimumDeployHeight](SetMinimumDeployHeight.md) |  |
| [SetAutoDeployHeight](SetAutoDeployHeight.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsEnabled of fort_glide_component` → `no component`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. It is not used by the default character. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
