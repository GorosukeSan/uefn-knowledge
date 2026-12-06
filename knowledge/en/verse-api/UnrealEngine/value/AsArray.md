# value.AsArray

> Summary: Retrieve an array value or fail if value is not a json array
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Retrieve an array value or fail if value is not a json array
AsArray<native><public>()<transacts><decides>:[]value
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Length, nesting, and AsArray of {} for [1, [2,3], {}]` → `len=3 nested=2 objAsArray=fail`
