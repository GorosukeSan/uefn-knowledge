# carryable_spawner_device.Explode

> Summary: Explode the carryable, if it exists.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Explode the carryable, if it exists.
Explode<public>():void = external {}

# Explode the carryable, if it exists.
# Assigns the provided `agent` as the explosion instigator.
Explode<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
