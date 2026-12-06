# chair_device.Disable

> Summary: Disables the Chair. A disabled Chair cannot be interacted with and any `agent` currently occupying the Chair will be ejected.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Disables the Chair.
# A disabled Chair cannot be interacted with
# and any `agent` currently occupying the Chair will be ejected.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
