# telekineticon_component.GetHeldProp

> Summary: Get the current object being grabbed. Fails if no object is being grabbed.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Items`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Get the current object being grabbed. Fails if no object is being grabbed.
GetHeldProp<native><public>()<transacts><decides>:creative_prop
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
