# conditional_button_device.SetItemScore

> Summary: Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1.
SetItemScore<public>(KeyItemIndex:int, Score:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetItemScore(0, 7) → GetItemScore(0), then restore` → `before=0 after=7`
