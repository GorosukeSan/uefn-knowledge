# conditional_button_device.Reset

> Summary: Resets this device to its original settings.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets this device to its original settings.
(/Fortnite.com/Devices/conditional_button_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetItemCountRequired(0, 4) / SetInteractionTime(2.5) → Reset → Get` → `required0=4 time=0.000000`
- Partially verified (v44.00, in the editor): `Reset without changing anything and see whether the interaction time and required count change (as placed, not after a change)` → `untouched Reset: time=0.000000->0.000000 required0=1->1 required1=1->1`
- Partially verified (v44.00, in the editor): `Change the required count for another index (1) and another interaction time (1.5), Reset, and also read the remaining required count` → `time 0.000000->1.5->0.000000 required0=1->1 required1=1->3->3 remaining1=3`

## Notes
- Calling Reset without changing anything did not change the operation time or the required count.
