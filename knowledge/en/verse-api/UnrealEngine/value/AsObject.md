# value.AsObject

> Summary: Retrieve an object value or fail if value is not a json object
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Retrieve an object value or fail if value is not a json object
AsObject<native><public>()<transacts><decides>:[string]value
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AsObject of {"a":1,"b":"s"} → AsInt of a, AsString of b` → `keys=2 a=1 b=s`

## Example
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (Fields := V.AsObject[]):
        Print("ok")
    else:
        Print("型が違う")
```
