# tracker_device.Load

> Summary: Loads tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Loads tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
Load<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- Effective only when *Use Persistence* is *Use*.
