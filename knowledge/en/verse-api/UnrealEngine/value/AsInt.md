# value.AsInt

> Summary: Retrieve an integer value or fail if value is not a json number
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Retrieve an integer value or fail if value is not a json number
AsInt<native><public>()<transacts><decides>:int
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `AsInt of each element of [1, 2.5, "3", true, null, 1e3, 9999999999999]` → `1:1 2.5:2 "3":fail true:fail 1e3:1000 big:9999999999999`

## Example
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Read(V:value)<transacts>:void =
    # Fails if the type does not match
    if (N := V.AsInt[]):
        Print("ok")
    else:
        Print("Wrong type")
```
