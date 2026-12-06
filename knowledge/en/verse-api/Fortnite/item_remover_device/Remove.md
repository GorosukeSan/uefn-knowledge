# item_remover_device.Remove

> Summary: Remove items from `Agent`s inventory. The items that are removed can be configured using *Affected Items*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Remove items from `Agent`s inventory. The items that are removed can be configured using *Affected Items*.
Remove<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
