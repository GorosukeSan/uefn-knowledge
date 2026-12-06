# fort_mantle_component

> Summary: Component encapsulating traversal onto ledges above hurdle height
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating traversal onto ledges above hurdle height
fort_mantle_component<native><public> := class<final_super><epic_internal>(component, enableable):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MinLedgeHeight` `@editable` | `var<private> MinLedgeHeight<native><public>:float = external {}` | Minimum ledge height the character can mantle onto, in cm. |
| `MinLedgeHeightInWater` `@editable` | `var<private> MinLedgeHeightInWater<native><public>:float = external {}` | Minimum ledge height the character can mantle onto while in water, in cm. |
| `MantleEvent` | `MantleEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMinLedgeHeight](SetMinLedgeHeight.md) |  |
| [SetMinLedgeHeightInWater](SetMinLedgeHeightInWater.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
(Unverified)
