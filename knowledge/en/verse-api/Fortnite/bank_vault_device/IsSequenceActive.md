# bank_vault_device.IsSequenceActive

> Summary: Whether the vault sequence is currently active and not paused.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Whether the vault sequence is currently active and not paused.
IsSequenceActive<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsSequenceActive[] before and after StartSequence` → `beforeStart=false afterStart=true`
