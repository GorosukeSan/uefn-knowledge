# score_manager_device.Increment

> Summary: Increments the score quantity to be awarded by the next activation by `1`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Increments the score quantity to be awarded by the next activation by `1`.
Increment<public>(Agent:agent):void = external {}

# Increments the score quantity to be awarded by the next activation by `1`.
Increment<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
