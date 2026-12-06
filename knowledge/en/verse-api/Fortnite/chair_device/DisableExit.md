# chair_device.DisableExit

> Summary: Prevents any seated `agent` from leaving the Chair manually. While Exit is disabled, call Eject to force them out.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Prevents any seated `agent` from leaving the Chair manually.
# While Exit is disabled, call Eject to force them out.
DisableExit<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
