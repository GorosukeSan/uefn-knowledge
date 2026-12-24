# value.AsString

> Summary: Retrieve an object value or fail if value is not a string
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Retrieve an object value or fail if value is not a string
AsString<native><public>()<transacts><decides>:string
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `AsString of ["a\nb", "\u3042", 1]` → `esc=len3 unicode=U+3042 num=fail`

## Example
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # Fails if the type does not match
    if (Text := V.AsString[]):
        Print("ok")
    else:
        Print("Wrong type")
```
