# or

> Summary: `or` evaluates the right side when the failable expression on the left fails. If the right side cannot fail, the whole cannot fail and acts as a fallback value.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Scores[Name] or 0
A[0] or B[0] or 0
```

## Rules
| Code | Result |
|---|---|
| `1 or 2`, `A or B` (logic) | V3513 (the left side must be failable) |
| `A[0] or -1` | Allowed outside a failure context |
| `A[0] or B[0]` (right can fail too) | The whole can fail (needs a `<decides>` function or similar) |
| Unrelated types on both sides | A common type (such as `comparable`); returning it as `:int` is V3510 |
| Using a binding made inside `or` outside | V3506 |
| `\|\|` / `or` as a definition name | V3100 / V3514 |

- Sides are tried left to right; when the left succeeds the right is not evaluated.
- A `set` on the failed left side is rolled back; changes on the successful right side remain.
- Give an option a default with `A? or 0`.
- To branch on which part failed, use `if ... else if`.

## Observed behaviour
- Skipping the right side, rollback of the failed left `set`, and a chain of three `or`s behave the same in a UEFN live session (v44.10) (Verified).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

ScoreOf(Scores:[string]int, Name:string)<computes>:int =
    Scores[Name] or 0

# Tries each source in order
FirstOfEither(A:[]int, B:[]int)<computes>:int =
    A[0] or B[0] or 0
```

## Common mistakes
- Putting `or` after an expression that cannot fail (V3513).
- A fallback of a different type widens the inferred type.

## Related
- [and](and.md) / [not](not.md) / [option](option.md) / [failure](failure.md)
