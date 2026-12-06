# FortPlayerUtilities.GetPlayersSpectating

> Summary: Returns an `[]player`s currently spectating `InPlayer`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortPlayerUtilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns an `[]player`s currently spectating `InPlayer`.
(InPlayer:player).GetPlayersSpectating<native><public>()<transacts>:[]player
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetPlayersSpectating(...)` on a value of `player`
