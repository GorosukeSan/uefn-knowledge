# fort_item_ability_component.AddItemAbility

> Summary: fort_item_ability_component.AddItemAbility
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
AddItemAbility<native><public>(InAbility:ability(ability_context, ability_effect))<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior summary
- Creating an ability requires deriving from the ability of `/Fortnite.com/Abilities`. Whether the ability activates in the editor is Unverified (no ability was created).
- `@available {MinUploadedAtFNVersion := 4200}`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddItemAbility (the same thing twice) and AddItemEquippedAbility on a fort_item_ability_component attached to an entity → array lengths and contents` → `default=0 item=2 equipped=1 firstSome=1 isEquipped=0`
