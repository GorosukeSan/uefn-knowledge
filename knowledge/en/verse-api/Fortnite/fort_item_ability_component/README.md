# fort_item_ability_component

> Summary: fort_item_ability_component
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_item_ability_component<native><public> := class<final><final_super>(component):
    @editable {}
    var<private> ItemAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    @editable {}
    var<private> ItemEquippedAbilities<native><public>:[]?ability(ability_context, ability_effect) = external {}

    AddItemEquippedAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void

    var<private> ComponentData<native><public>:fort_item_ability_component_data = external {}

    var<private> Equipped<native><public>:logic = external {}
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

## Behavior summary
- When added to a held item, `Equipped` is false → true after Equip → false after Unequip (verified (v44.00, in the editor): in both directions, Equip / Unequip).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Whether held_item_template / pistol_template / assault rifle have fort_item_ability_component, and the default counts` → `held/pistol/AR: none none none`
- Partially verified (v44.00, in the editor): `Add fort_item_ability_component to a held item and see whether Equipped changes with Equip / Unequip` → `addedComp equippedFlag before=f afterEquip=t afterUnequip=f`
