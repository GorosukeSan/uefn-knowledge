# fort_item_ability_component

> Summary: fort_item_ability_component
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_item_ability_component<native><public> := class<final><final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemAbilities` `@editable` | `var<private> ItemAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}` |  |
| `ItemEquippedAbilities` `@editable` | `var<private> ItemEquippedAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}` |  |
| `ComponentData` | `var<private> ComponentData<native><public>:fort_item_ability_component_data = external {}` |  |
| `Equipped` | `var<private> Equipped<native><public>:logic = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddItemAbility](AddItemAbility.md) |  |
| [AddItemEquippedAbility](AddItemEquippedAbility.md) |  |
