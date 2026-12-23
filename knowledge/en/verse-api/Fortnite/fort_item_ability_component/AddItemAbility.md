# fort_item_ability_component.AddItemAbility

> Summary: fort_item_ability_component.AddItemAbility
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
AddItemAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- Creating an ability requires deriving from the ability of `/Fortnite.com/Abilities`.
- `@available {MinUploadedAtFNVersion := 4200}`.

## Behavior in the editor
- v44.00: `AddItemAbility (the same thing twice) and AddItemEquippedAbility on a fort_item_ability_component attached to an entity → array lengths and contents` → `default=0 item=2 equipped=1 firstSome=1 isEquipped=0`
