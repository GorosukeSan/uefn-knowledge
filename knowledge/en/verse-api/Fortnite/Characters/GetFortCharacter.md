# Characters.GetFortCharacter

> Summary: Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
(InAgent:agent).GetFortCharacter<native><public>()<transacts><decides>:fort_character
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetFortCharacter(...)` on a value of `agent`
