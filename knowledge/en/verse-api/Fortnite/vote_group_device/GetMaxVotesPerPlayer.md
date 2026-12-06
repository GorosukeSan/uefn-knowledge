# vote_group_device.GetMaxVotesPerPlayer

> Summary: The total number of times each player can vote in this poll. If zero or less, players cannot vote.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The total number of times each player can vote in this poll.
# If zero or less, players cannot vote.
GetMaxVotesPerPlayer<final><public>():int = external {}
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
