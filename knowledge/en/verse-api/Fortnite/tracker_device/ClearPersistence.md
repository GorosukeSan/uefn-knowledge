# tracker_device.ClearPersistence

> Summary: Clears tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
ClearPersistence<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Effective only when *Use Persistence* is *Use*.
