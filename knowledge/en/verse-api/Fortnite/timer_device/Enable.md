# timer_device.Enable

> Summary: Enables this device for `Agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables this device for `Agent`.
Enable<public>(Agent:agent):void = external {}

# Enables this device.
Enable<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable → Start → after 0.5 seconds` → `activeAfterEnableStart=59.499123`
