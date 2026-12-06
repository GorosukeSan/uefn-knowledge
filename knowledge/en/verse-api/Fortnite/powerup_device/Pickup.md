# powerup_device.Pickup

> Summary: Grants this powerup to `Agent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Grants this powerup to `Agent`.
Pickup<public>(Agent:agent):void = external {}

# Grants this powerup without an agent reference.
# Requires *Apply To* set to *All Players*.
Pickup<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
