# computes

> Summary: `<computes>` declares that a function neither reads nor writes state nor allocates (same input, same result). It may still not terminate, so recursion is allowed.
> Applies to: UEFN v44.10

## Syntax
```verse
Name(Args)<computes>:return_type
Name(Args)<computes><decides>:return_type
point := struct<computes>:
```

## Where it can be used
- Functions and methods, classes, structs, interfaces, function types.

## Rules
| Item | Result |
|---|---|
| Defining or reading a `var` (local ones too) | V3512 |
| Creating a class / struct without the specifier | V3512 (`class<computes>` / `struct<computes>` can be created) |
| Calling `Sqrt`, `Floor`, `Lerp` or `Print` | V3512 |
| Converting a float to a string (`ToString(X)`, `"{X}"`) | V3512. An int is fine |
| Parent of a `class<computes>` | The parent class and interfaces must also be `<computes>` |
| A `var` field in a `class<computes>` | V3512 (`<transacts>` methods are allowed) |
| Function types | A `<computes>` function can be passed where `<transacts>` is expected; not the reverse (V3509) |
| With `<transacts>` or `<converges>`, or `<computes><computes>` | V3565 |
| Calling your own `<computes>` function in a constant or field initializer | V3582 |

- Allowed: arithmetic, comparison, array concatenation, `for`, `if`, `logic{}`, `option{}`, reading fields that are not `var`, and `Min`, `Max`, `Clamp`, `Mod`, `Find`, `ToString` of an int.
- Local `var`s are not allowed either, so write an accumulating calculation with recursion, or make it `<transacts>`.

```verse
Sum(Values:[]int, Index:int)<computes>:int =
    if (Value := Values[Index]):
        Value + Sum(Values, Index + 1)
    else:
        0
```

- It can be combined with `<suspends>`, `<reads>`, `<writes>` and `<allocates>`.
- Parametric `<localizes>` functions cannot be called from `<computes>` code (V3512).
- According to The Book of Verse, a function without `<reads>` promises "same input, same output", so its body cannot be changed after publishing ([publish compatibility](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

point := struct<computes>:
    X:int = 0
    Y:int = 0

computes_demo_device := class(creative_device):
    Add(A:point, B:point)<computes>:point =
        point{X := A.X + B.X, Y := A.Y + B.Y}

    # Recursion is allowed
    Factorial(N:int)<computes>:int =
        if (N <= 1):
            1
        else:
            N * Factorial(N - 1)

    OnBegin<override>()<suspends>:void =
        Sum := Add(point{X := 1}, point{Y := 2})
        Print("x={Sum.X} y={Sum.Y} f={Factorial(5)}")
```

## Common mistakes
- Reading a `var`.
- Putting it on a public API that may read state later (use [reads](reads.md)).

## Related
[effects](effects.md) / [converges](converges.md) / [reads](reads.md) / [decides](decides.md) / [Class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)
