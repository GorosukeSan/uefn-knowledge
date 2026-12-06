# teleporter_device.Teleport

> Summary: Teleport `Agent` to this device.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleport `Agent` to this device.
Teleport<public>(Agent:agent):void = external {}

@available {MinUploadedAtFNVersion := 4300}
# Teleport `Prop` to this device.
Teleport<public>(Prop:creative_prop):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Teleport the player → movement and distance from the device` → `moved=1952.908582 distToDevice=77.149998`
