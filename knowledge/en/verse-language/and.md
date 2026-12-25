# and

> Summary: `and` succeeds when both failable operands succeed; its value is that of the right operand. For `logic` values write `A? and B?`.
> Applies to: UEFN v44.10

## Syntax
```verse
ExprA and ExprB
```

## Rules
- The left side must be a failable expression. `1 and 2` and `2 and A[0]` are V3513. The right side may be infallible: `A[0] = 1 and 2` gives 2 when the left succeeds. For `A:logic`, write `A? and B?`, not `A and B`.
- On success the value is that of the right operand.
- If the left side fails, the right side is not evaluated.
- It binds tighter than `or`. Three or more operands can be chained.
- A name bound on the left can be used on the right: `(X := A[0]) and X > 0`. Names bound inside `and` cannot be used in the body (V3506). Use the comma form `if (A, B):` when you need them.
- The whole expression is failable, so outside a [failure context](failure.md) such as an `if` condition it is V3512. With a fallback, `(L? and 1) or 2`, it is allowed there.
- `&&` does not exist (V3100). `and` cannot be used as a definition name (V3514).

## Observed behaviour
- v44.10: operands are evaluated left to right and the value is the right one.
- v44.10: the right side is not evaluated when the left side fails.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

range_demo_device := class(creative_device):
    # Succeeds only when both checks pass
    InRange(Value:int)<computes><decides>:void =
        Value >= 0 and Value <= 100

    SumFirstTwo(Values:[]int):int =
        # With commas the bound names are visible in the body
        if (X := Values[0], Y := Values[1]):
            X + Y
        else:
            0

    OnBegin<override>()<suspends>:void =
        if (InRange[50]):
            Print("sum={SumFirstTwo(array{1, 2})}")
```

## Common mistakes
- Using a `logic` without `?` (V3513).
- Using X and Y from `(X := A[0]) and (Y := A[1])` in the body (V3506).
- Writing `&&` (V3100).

## Related
[or](or.md) / [not](not.md) / [logic](logic.md) / [if](if.md) / [failure](failure.md) / [Control-flow pitfalls](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
