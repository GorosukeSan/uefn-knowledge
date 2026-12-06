# vote_option_interface.GetVoteGroup

> Summary: Returns the group device this option corresponds to, if any. Fails if the option is not in a group, or there is no corresponding group device with the same ID.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the group device this option corresponds to, if any.
# Fails if the option is not in a group, or there is no corresponding group device with the same ID.
GetVoteGroup<public>():?vote_group_device
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
