# writes

> Summary: The `<writes>` effect specifier stands for writing state. `set` needs reads, writes and allocates, so `<writes>` alone cannot `set`. Use `<transacts>` for ordinary writes.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Name()<writes>:void
Name2()<reads><writes><allocates>:void
```

## Where it can be used
- Functions and methods, classes and interfaces, function types.

## Rules
Results of a `set` on a class var with different specifiers.
| Specifiers | Result |
|---|---|
| `<writes>` | V3512 (no reads) |
| `<reads><writes>` | V3512 (no allocates) |
| `<reads><writes><allocates>` / `<transacts>` | Passes |
| `<allocates>` / `<reads>` | V3512 |

- A `<writes>` function cannot read a var. `<transacts>` functions can call it; `<computes>` ones cannot (V3512).
- `<writes><writes>` and combining with `<transacts>` are V3565. `<computes><writes>` is allowed.
- No declaration in the v44.10 digest has `<writes>`. You will almost never write it on its own.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

box := class:
    var Value:int = 0

    # set needs reads, writes and allocates together
    Put()<reads><writes><allocates>:void =
        set Value = 1
```

## Common mistakes
- Adding `<writes>` "because it writes" and getting V3512 on `set`.

## Related
- [effects](effects.md) / [transacts](transacts.md) / [reads](reads.md) / [allocates](allocates.md)
