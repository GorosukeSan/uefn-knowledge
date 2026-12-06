# inventory_component.GetEquippedItems

> Summary: inventory_component.GetEquippedItems
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
GetEquippedItems<final><native><public>():[]entity
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetEquippedItems before and after Equip and after Unequip` → `before=0 afterEquip=1 isItem=true afterUnequip=0`
