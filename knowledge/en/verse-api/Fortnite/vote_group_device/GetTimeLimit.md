# vote_group_device.GetTimeLimit

> Summary: The amount of time this poll is available before ending, in seconds. If set to zero, the poll will not be ended by a time limit.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The amount of time this poll is available before ending, in seconds.
# If set to zero, the poll will not be ended by a time limit.
GetTimeLimit<final><public>():float = external {}
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
