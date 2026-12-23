# fort_item_ability_component.AddItemEquippedAbility

> Summary: fort_item_ability_component.AddItemEquippedAbility
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
AddItemEquippedAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- `@available {MinUploadedAtFNVersion := 4200}`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItemAbility (the same thing twice) and AddItemEquippedAbility on a fort_item_ability_component attached to an entity → array lengths and contents` → `default=0 item=2 equipped=1 firstSome=1 isEquipped=0`
