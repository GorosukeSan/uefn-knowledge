# conditional_button_device.GetItemCountRequired

> Summary: Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch.
GetItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemCountRequired(0 / 1 / -1)` → `0=1 1=1 -1=0`

## Notes
- An out-of-range index of -1 returned 0.
