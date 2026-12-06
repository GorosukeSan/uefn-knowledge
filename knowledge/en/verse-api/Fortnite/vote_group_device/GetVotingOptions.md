# vote_group_device.GetVotingOptions

> Summary: Get the list of options currently in this voting group.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Get the list of options currently in this voting group.
GetVotingOptions<final><public>():[]vote_option_interface = external {}
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
