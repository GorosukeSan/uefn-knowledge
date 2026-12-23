# value.AsFloat

> Summary: Retrieve a float value or fail if value is not a json number
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Retrieve a float value or fail if value is not a json number
AsFloat<native><public>()<transacts><decides>:float
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AsFloat of each element of [1, 2.5, "x"]` → `1:1.000000 2.5:2.500000 x:fail`

## Example
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (X := V.AsFloat[]):
        Print("ok")
    else:
        Print("型が違う")
```
