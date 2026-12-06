# conditional_button_device.GetItemScore

> Summary: Returns the score to be awarded for a key item.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the score to be awarded for a key item.
GetItemScore<public>(KeyItemIndex:int)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemScore(0 / 1)` → `0=0 1=0`
