# value.AsString

> Summary: Retrieve an object value or fail if value is not a string
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Retrieve an object value or fail if value is not a string
AsString<native><public>()<transacts><decides>:string
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AsString of ["a\nb", "\u3042", 1]` → `esc=len3 unicode=あ num=fail`

## Example
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # 型が合わなければ失敗する
    if (Text := V.AsString[]):
        Print("ok")
    else:
        Print("型が違う")
```
