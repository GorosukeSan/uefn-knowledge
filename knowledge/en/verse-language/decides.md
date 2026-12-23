# decides

> Summary: `<decides>` is the effect specifier of a function that may fail. It is called with square brackets (`F[]`) and only inside a failure context.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Name(Args)<decides><transacts>:return_type      # either order
Name(Args)<computes><decides>:return_type       # a check that touches no state
Use(G(:int)<computes><decides>:int)             # allowed on function types
```

## Where it can be used
- Functions, methods, interface methods, function types and [constructor](constructor.md) functions. Not on a class (`class<decides>` is V3512).

## Rules
- Calling `F(1)` with parentheses is V3511. Calling a non-`<decides>` function as `F[1]` is also V3511.
- `F[]` outside a failure context is V3512. Inside a `<decides>` function you call it directly and failure propagates to the caller.
- On failure, `set` operations in that context are rolled back ([failure](failure.md)).
- A function with only `<decides>` remains no_rollback, so calling it in `if (F[])` is V3512. Add `<computes>` or `<transacts>` (or `<reads>`).
- Combining with `<suspends>` is V3656.
- In a `<decides>` function returning `void`, `return` inside `if` is V3535.
- Adding `<decides>` in an override is V3532 / V3523; removing it compiles.
- Use `not F[]` for "if it fails" and `option{F[1]}` to turn failure into a `?t` value.

## Observed behaviour
- `Verified` (v44.10): `set` in a failed function is rolled back and kept on success.
- `Verified` (v44.10): when the third condition of an `if` fails, the `set` of the first two is rolled back before else runs.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

decides_demo_device := class(creative_device):
    # Fails instead of returning false
    Positive(Value:int)<computes><decides>:int =
        Value > 0
        Value

    # Turns failure into an option value
    AsOption(Value:int)<computes>:?int =
        option{ Positive[Value] }

    OnBegin<override>()<suspends>:void =
        if (Result := Positive[5]):
            Print("ok {Result}")
        if (not Positive[-1]):
            Print("negative rejected")
        if (Value := AsOption(2)?):
            Print("value {Value}")
```

## Common mistakes
- Calling with parentheses, `F(x)` (V3511).
- Writing only `<decides>` and then being unable to call it from `if`.
- Writing `<suspends><decides>` (V3656).

## Related
[failure](failure.md) / [if](if.md) / [option](option.md) / [effects](effects.md) / [transacts](transacts.md) / [computes](computes.md) / [suspends](suspends.md) / [constructor](constructor.md)
