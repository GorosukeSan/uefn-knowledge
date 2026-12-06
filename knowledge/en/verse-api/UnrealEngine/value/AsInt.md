# value.AsInt

> Summary: Retrieve an integer value or fail if value is not a json number
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Retrieve an integer value or fail if value is not a json number
AsInt<native><public>()<transacts><decides>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AsInt of each element of [1, 2.5, "3", true, null, 1e3, 9999999999999]` → `1:1 2.5:2 "3":fail true:fail 1e3:1000 big:9999999999999`
