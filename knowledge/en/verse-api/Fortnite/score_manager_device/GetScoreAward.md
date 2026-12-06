# score_manager_device.GetScoreAward

> Summary: Returns the score to be awarded by the next activation.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the score to be awarded by the next activation.
GetScoreAward<public>()<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
