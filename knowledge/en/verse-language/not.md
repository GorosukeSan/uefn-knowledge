# not

> Summary: `not` is a prefix operator that succeeds when the failable expression inside fails, and fails when it succeeds. Changes and bindings made inside do not survive.
> Applies to: UEFN v44.10

## Syntax
```verse
not Flag?
not A = B
not Items[0]
```

## Rules
| Code | Result |
|---|---|
| `not 1`, `not A` (`A:logic`) | V3513 (write `not A?`) |
| `not` outside a [failure context](failure.md) such as an `if` condition | V3512 |
| `not N = 5` | `not (N = 5)` (binds more weakly than comparison) |
| Using a binding made inside `not` | V3506 |
| `not not A?` | Allowed |
| A `<suspends>` call inside `not` | V3512 |
| `!` | V3100 (use `and` `or` `not`) |
| `not` as a definition name, `not:int = 1` | V3100 |

- A `set` inside `not` never remains, whether the inside succeeds or fails.
- It works inside `<decides><computes>` functions.
- For the inverted logic value write `logic{not A?}`. The value of a successful `not` is `false`, not `true`, so this function type-checks but always returns `false`:

```verse
# Always false, even on success
IsOff(Flag:logic)<computes><decides>:logic =
    not Flag?
```

- `not not A?` succeeds when `A?` does, but a `set` inside does not remain. It tests whether something would succeed without changing anything.
- `not` applies to one operand: `not A? and B?` is `(not A?) and B?`. To invert the whole, write `not (A? and B?)`.
- If you need the inner value afterwards, use `if ... else` instead of `not`.

## Observed behaviour
- The non-surviving `set` inside `not`, and a `set` after a successful `not not`, behave the same in a UEFN live session (v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Succeeds only when the name is not in the list
RequireNew(Names:[]string, Name:string)<decides><transacts>:void =
    not Names.Find[Name]

Toggle(B:logic)<computes>:logic =
    logic{not B?}
```

## Common mistakes
- Writing `not Flag` (the `?` is needed).
- Using `X` after `not (X := A[0])`.

## Related
- [and](and.md) / [or](or.md) / [logic](logic.md) / [failure](failure.md)
- [Control flow pitfalls](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
