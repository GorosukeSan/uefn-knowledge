# at

> Summary: `at` writes the failable call `F[X]` as `F at X`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F at 1          # same as F[1]
```

## Rules
- A `<decides>` function can be called as `F at 1`. Using it on a non-`<decides>` function is V3511.
- It is a failable call, so it must be in a failure context or a `<decides>` function.
- A definition named `at` (`at := 1`) passes the type checker.
- The parenthesis-call counterpart is [of](of.md).
- Function calls were checked with the type checker (for arrays see Observed behaviour below). Ordinary code uses square brackets.

## Observed behaviour
- `Build-verified` (v44.10): `A at 0` on an array builds in UEFN.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

at_demo_device := class(creative_device):
    Positive(Value:int)<computes><decides>:int =
        Value > 0
        Value

    OnBegin<override>()<suspends>:void =
        # Same as Positive[5]
        if (Result := Positive at 5):
            Print("ok {Result}")
```

## Common mistakes
- Using `at` on a function that cannot fail (V3511).
- Reading it as a word about positions.
- Using it outside a failure context.

## Related
[of](of.md) / [failure](failure.md) / [decides](decides.md)
