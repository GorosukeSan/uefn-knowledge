# option (`?t`)

> Summary: `?t` holds either one value of type t or nothing (`false`). Create it with `option{expr}` and unwrap it with `X?` (fails if empty). Inside `option{}` is a failure context, so a failing expression gives `false`.
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
| Goal | Code |
|---|---|
| Type (may be nested) | `?int`, `??int` |
| With value / empty | `option{5}` / `false` |
| Unwrap (can fail) | `if (V := X?)` |
| Unwrap with default | `X? or 7` |

## Rules
| Code | Result |
|---|---|
| `X:?int = 5` | V3509 (write `option{5}`) |
| `option{}` (no content) | V3622 (use `false` for empty) |
| `?` on a non-option | V3509 (`?` is for logic and option) |
| `Y := X?` outside a failure context | V3512 |
| `set X? = 2` (assigning only the content) | V3512 + V3509 (assign the whole: `set X = option{2}`) |
| `"{X}"` | V3509 |

- `option{A[5]}` (out of range) is `false`. A failure inside `option{}` also rolls back its `set`s.
- A `<decides>` function can be turned into a value with `option{F[1]}`. It is V3512 if the enclosing function has no effect specifier, so make it `<computes><decides>` or similar.
- `Z := option{false}` without a type becomes `?logic`. Binding `F := false` gives type logic, which does not fit `?string`. Write `false` directly or annotate the type.
- `if … then option{1} else false` without an annotation becomes `comparable`, so `?` is unavailable. Write `X:?int = ...`.
- Options can be compared with `=` and used as map keys (when the content is comparable).
- For `??int`, `option{false}` succeeds on the outer `?` and fails on the inner; `false` fails at the outer.

## Observed behaviour
- Binding with `?`, emptying with `set`, and nested options behave the same in a UEFN live session (v44.10) (Verified).
- When a condition containing a `set` of `var Op:?int = false` fails, `Op` stays empty (Verified, v44.00).

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

FindIndex(A:[]int, X:int)<computes>:?int =
    for (I -> V : A, V = X):
        return option{I}
    false

Run()<transacts>:int =
    FindIndex(array{5, 6}, 6)? or -1
```

## Related
- [logic](logic.md) / [failure](failure.md) / [array](array.md) / [map](map.md)
