# false / true

> Summary: `true` and `false` are the values of `logic`. `false` is also the empty option, and `false` in type position is the type with no values.
> Applies to: UEFN v44.10

## Syntax
```verse
B:logic = true
O:?int = false          # empty option
A:[]false = array{}     # false as a type
```

## Rules
- Using a `logic` directly as an `if` condition is V3513; write `X?`.
- `not true` is V3513 / V3512. Negate with `logic{not B?}`.
- `logic{X > 0}` turns the success of a failable expression into a value.
- `true + 1` is V3509, `0` is not a `logic` (`L:logic = 0` is V3509), `"{true}"` is V3509.
- When branching on a `logic` with `case`, include `_`; without it, outside a [failure context](failure.md), it is V3512 ([case](case.md)).
- No value can be given to a variable or parameter of type `false` (V3509). Returning a value from a function whose return type is `false` is V3510. `MakeSuccess` returns `result(t, false)`, meaning the error side holds no value.
- `true` / `false` cannot be used as definition names (V3514).
- With three or more exclusive states use an [enum](enum.md) instead of several `logic`s.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

logic_demo_device := class(creative_device):
    IsEven(Value:int)<computes>:logic =
        logic:
            Mod[Value, 2] = 0

    Label(Flag:logic)<computes>:string =
        if (Flag?):
            "on"
        else:
            "off"

    OnBegin<override>()<suspends>:void =
        Print(Label(IsEven(4)))
```

## Common mistakes
- Writing `if (Flag)`.
- Writing `not Flag` as a value.
- Confusing `option{false}` (has a value) with `false` (empty).

## Related
[logic](logic.md) / [option](option.md) / [not](not.md) / [case](case.md) / [enum](enum.md)
