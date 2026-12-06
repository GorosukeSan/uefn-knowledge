# item_granter_device.GrantItem

> Summary: Grants an item to `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Grants an item to `Agent`.
GrantItem<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to ItemGrantedEvent / GrantItemWithCountEvent and GrantItem(P)` → `granted=0 withCount=0 lastCount=-99 index=0`
