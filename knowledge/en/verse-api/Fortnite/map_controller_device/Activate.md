# map_controller_device.Activate

> Summary: Adds the map controller to the provided `Agent`'s map controller stack. If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Adds the map controller to the provided `Agent`'s map controller stack.
# If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
Activate<public>(Agent:agent):void = external {}

# Adds the map controller to all `agent`s in the experience.
# If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
Activate<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
