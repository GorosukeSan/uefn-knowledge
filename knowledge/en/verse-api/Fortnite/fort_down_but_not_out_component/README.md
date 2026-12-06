# fort_down_but_not_out_component

> Summary: Component encapsulating Down But Not Out settings for a Fortnite character
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating Down But Not Out settings for a Fortnite character
fort_down_but_not_out_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MaxSpeed` `@editable` | `var<private> MaxSpeed<native><public>:float = external {}` | Maximum movement speed while in the downed state, in cm/s. |
| `PercentageHealthAfterRevive` `@editable` | `var<private> PercentageHealthAfterRevive<native><public>:float = external {}` | Percentage of maximum health restored by a successful revive. |
| `Revivable` `@editable` | `var<private> Revivable<native><public>:logic = external {}` | Whether the character can be revived by interaction while downed. |
| `TimeToRevive` `@editable` | `var<private> TimeToRevive<native><public>:float = external {}` | Seconds a reviver must hold the revive interaction to complete it. |
| `EnterDBNOEvent` | `EnterDBNOEvent<native><public>:listenable(entity) = external {}` |  |
| `ExitDBNOEvent` | `ExitDBNOEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMaxSpeed](SetMaxSpeed.md) |  |
| [SetPercentageHealthAfterRevive](SetPercentageHealthAfterRevive.md) |  |
| [SetRevivable](SetRevivable.md) |  |
| [SetTimeToRevive](SetTimeToRevive.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `IsEnabled of fort_down_but_not_out_component` → `no component`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. It is not used by the default character. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
