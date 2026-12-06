# bank_vault_device.Disable

> Summary: Disable the device. Pauses vault sequence.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disable the device. Pauses vault sequence.
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → IsEnabled → StartSequence → IsSequenceActive` → `enabled=false sequenceAfterStart=false`
