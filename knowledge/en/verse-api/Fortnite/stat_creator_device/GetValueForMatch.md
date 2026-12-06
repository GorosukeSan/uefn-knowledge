# stat_creator_device.GetValueForMatch

> Summary: Returns stat Value for the match. Succeeds if *Scope* is set to *Match*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns stat Value for the match.
# Succeeds if *Scope* is set to *Match*.
GetValueForMatch<public>()<transacts><decides>:int = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
