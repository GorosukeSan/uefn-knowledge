# vote_group_device.EndVote

> Summary: Prevents any more votes from being cast and picks a winner based on vote count.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Prevents any more votes from being cast and picks a winner based on vote count.
EndVote<final><public>():void = external {}
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
