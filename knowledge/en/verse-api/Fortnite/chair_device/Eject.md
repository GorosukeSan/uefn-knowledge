# chair_device.Eject

> Summary: Ejects any `agent` currently in the chair.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Ejects any `agent` currently in the chair.
Eject<public>():void = external {}

# Makes `Agent` exit this chair if they are currently in the chair.
Eject<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
