# objective.GetProgress

> Summary: Returns a `message` describing progress, for example `"3 / 10"`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Returns a `message` describing progress, for example `"3 / 10"`.
GetProgress<native><native_callable><public>()<reads>:message
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Localize before and after advancing an overridden GetProgress twice` → `before="0 / 10" after2="2 / 10"`

## Specification (declarations)
- The return type is `message`. It cannot be converted to `string` with `ToString(...)` or `"{...}"`, which gives V3509 (`ToString` has no form that takes `message`). To make a string, use `Localize(O.GetProgress())` (the editor record uses this form too).

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

HalfText<localizes>:message = "半分以上"
StartText<localizes>:message = "進行中"

getprogress_example := class(objective):
    var Count:int = 0
    Target:int = 10

    # 進捗を表すメッセージを返す
    GetProgress<override>()<reads>:message =
        if (Count * 2 >= Target):
            HalfText
        else:
            StartText
```
