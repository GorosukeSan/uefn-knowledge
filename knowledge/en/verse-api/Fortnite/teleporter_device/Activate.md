# teleporter_device.Activate

> Summary: Teleport `Agent` to the target group using this device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Teleport `Agent` to the target group using this device.
Activate<public>(Agent:agent):void = external {}

@available {MinUploadedAtFNVersion := 4300}
# Teleport `Prop` to the target group using this device.
Activate<public>(Prop:creative_prop):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
