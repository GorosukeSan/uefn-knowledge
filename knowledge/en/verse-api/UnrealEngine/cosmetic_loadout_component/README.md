# cosmetic_loadout_component

> Summary: Lives on the base character entity
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Characters/Cosmetics`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Lives on the base character entity
cosmetic_loadout_component<native><public> := class<final_super><epic_internal>(component):
    @editable
    var<private> CosmeticLoadout<native><public>:[cosmetic_category]castable_concrete_subtype(cosmetic) = external {}

    # Put NewCosmetic in Category, replacing whatever occupied it.
    SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void

    # Applies the authored loadout through the same path a runtime change takes.
    OnAddedToScene<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CosmeticLoadout` `@editable` | `var<private> CosmeticLoadout<native><public>:[cosmetic_category]castable_concrete_subtype(cosmetic) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetCosmetic](SetCosmetic.md) | Put NewCosmetic in Category, replacing whatever occupied it. |
| [OnAddedToScene](OnAddedToScene.md) | Applies the authored loadout through the same path a runtime change takes. |

## Behavior in the editor
(Unverified)
