# fort_swim_component

> Summary: Component encapsulating surface water traversal with a dedicated movement speed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating surface water traversal with a dedicated movement speed
fort_swim_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SwimSpeed` `@editable` | `var<private> SwimSpeed<native><public>:float = external {}` | Maximum speed while swimming, in cm/s. |
| `EnterSwimEvent` | `EnterSwimEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitSwimEvent` | `ExitSwimEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetSwimSpeed](SetSwimSpeed.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsEnabled of fort_swim_component` → `no component`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. It is not used by the default character. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
