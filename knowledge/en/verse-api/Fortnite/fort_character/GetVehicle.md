# fort_character.GetVehicle

> Summary: Returns the `fort_vehicle` for `InCharacter`. Fails if `InCharacter` is not associated with a `fort_vehicle`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the `fort_vehicle` for `InCharacter`.
# Fails if `InCharacter` is not associated with a `fort_vehicle`.
(InCharacter:fort_character).GetVehicle<native><public>()<transacts><decides>:fort_vehicle
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetVehicle(...)` on a value of `fort_character`
