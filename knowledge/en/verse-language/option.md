# option (`?t`)

> Summary: `?t` holds either one value of type t or nothing (`false`). Create it with `option{expr}` and unwrap it with `X?` (fails if empty). Inside `option{}` is a failure context, so a failing expression gives `false`.
> Applies to: UEFN v44.00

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
| `if (X)` (no `?`) | V3513 |
| `false =>` in `case (X)` | V3618 (use `if (Y := X?)`) |
| `Y := X?` outside a failure context | V3512 |
| `set X? = 2` (assigning only the content) | V3512 + V3509 (assign the whole: `set X = option{2}`) |
| `"{X}"` | V3509 |

- `option{A[5]}` (out of range) is `false`. A failure inside `option{}` also rolls back its `set`s.
- A `<decides>` function can be turned into a value with `option{F[1]}`. It is V3512 if `F` has only `<decides>`, because `F` is still no_rollback ("cannot be undone on failure"); make `F` `<computes><decides>` or similar. The function that writes `option{F[1]}` needs no specifier.
- `option{}` can hold several expressions. Separated by new lines or `;`, the last one is the value; separated by `,`, they form a tuple.

```verse
DoubledHead(A:[]int)<computes>:?int =
    option:
        X := A[0]
        X > 0
        X * 2
```

- `option{X? + 1}` is empty when X is empty.
- `Z := option{false}` without a type becomes `?logic`. Binding `F := false` gives type logic, which does not fit `?string`. Write `false` directly or annotate the type.
- `if … then option{1} else false` without an annotation becomes `comparable`, so `?` is unavailable. Write `X:?int = ...`.
- Options can be compared with `=` and used as map keys (when the content is comparable). Comparing options of a class that is not `<unique>` is V3509.
- For `??int`, `option{false}` succeeds on the outer `?` and fails on the inner; `false` fails at the outer.

### Working with the content
Each of these fails when the option is empty.
| Goal | Code |
|---|---|
| Read a field | `X?.N or 0` |
| Set a var of the object inside | `if (set X?.N = 3) {}` |
| Call a method | `if (X?.Add()) {}` (`Add` is `<transacts>` or similar) |
| Read an option stored in a map | `M["a"]? or 0` |
| Collect only the values present | `for (X : A, Y := X?). Y` |
| Test for empty | `not X?`, `logic{X?}` |

## Observed behaviour
- Binding with `?`, emptying with `set`, and nested options behave the same in a UEFN live session (v44.10).
- When a condition containing a `set` of `var Op:?int = false` fails, `Op` stays empty (v44.00).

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
