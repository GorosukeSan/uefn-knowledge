# vote_group_device.BeginVote

> Summary: Allows votes to be cast for this group’s options, and starts a timer if applicable.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Allows votes to be cast for this group’s options, and starts a timer if applicable.
BeginVote<final><public>():void = external {}
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
