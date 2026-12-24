# objective.GetProgress

> Summary: Returns a `message` describing progress, for example `"3 / 10"`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## Declaration
```verse
# Returns a `message` describing progress, for example `"3 / 10"`.
GetProgress<native><native_callable><public>()<reads>:message
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- v44.00: `Localize before and after advancing an overridden GetProgress twice` → `before="0 / 10" after2="2 / 10"`

## Specification (declarations)
- The return type is `message`. It cannot be converted to `string` with `ToString(...)` or `"{...}"`, which gives V3509 (`ToString` has no form that takes `message`). To make a string, use `Localize(O.GetProgress())` (the editor record uses this form too).

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

HalfText<localizes>:message = "Over halfway"
StartText<localizes>:message = "In progress"

getprogress_example := class(objective):
    var Count:int = 0
    Target:int = 10

    # Return a message describing the progress
    GetProgress<override>()<reads>:message =
        if (Count * 2 >= Target):
            HalfText
        else:
            StartText
```
