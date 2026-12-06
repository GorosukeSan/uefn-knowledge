# FortPlayerUtilities.GetSpectators

> Summary: Returns an `[]agent`s currently spectating `InAgent`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortPlayerUtilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns an `[]agent`s currently spectating `InAgent`.
(InAgent:agent).GetSpectators<native><public>()<transacts>:[]agent
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetSpectators(...)` on a value of `agent`
