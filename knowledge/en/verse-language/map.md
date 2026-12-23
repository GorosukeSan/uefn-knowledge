# map (`[k]v`)

> Summary: `[k]v` is a value-type table from keys to values. It keeps insertion order, and `M[K]` fails for a missing key. `set M[K] = V` must be in a failure context. Removing a key with `set M[K] : false` is not available as of UEFN v44.00 (V3502).
> Applies to: UEFN v44.00 | Confidence: Standalone-verified

## Syntax
- Literal `map{1 => "a", 2 => "b"}`, empty `M:[string]int = map{}`. Mixing value or key types yields a common type.
- Read with `M[K]` (can fail). `for (K -> V : M)` iterates keys and values, `for (V : M)` values only.
- Add or update with `set M[K] = V`. Outside a failure context it is V3512.
- There is no `M + N` (V3509). Concatenate with `ConcatenateMaps(A, B)`.

## Rules
### Key types
| Type | Allowed |
|---|---|
| int, float, char, string, enum, option, tuple, struct (all fields comparable), `class<unique>` | Yes |
| Ordinary class, `any` | No (V3509) |
| `[]int` or map (arrays other than string), tuples containing arrays | No (V3502 "not yet implemented") |

### Order and values
- Order is insertion order. `set` on an existing key keeps its position.
- For duplicate keys in a literal the later value wins at the first position. `ConcatenateMaps` is the same: B's value, A's position.
- `=` also compares order: same contents in a different order are not equal.
- It is a value: after `N := M`, changing M does not change N.
- float keys follow the rules of `=` (`0.0` and `-0.0` are the same; NaN finds NaN).
- A nested `set H["x"][2] = 2` fails if the outer key is missing.
- Additions in a failure context are rolled back on failure.
- Adding while iterating with `for` does not change the number of iterations.
- `set M[K] : false` runs in the standalone (UE6) runtime, but the type checker matching UEFN v44.00 reports V3502. Rebuild the map as in `RemoveKey` below.

## Observed behaviour
A UEFN live session (v44.00) matched the standalone runtime (Verified).
- Order after add and update, struct keys (an omitted field equals the default), keys of structs holding floats (0.0 and -0.0, and NaNs, are one key), tuple keys.

## Samples
(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

RemoveKey(M:[int]string, K:int)<transacts>:[int]string =
    var R:[int]string = map{}
    for (Key -> V : M, Key <> K):
        if (set R[Key] = V) {}
    R

Run()<transacts>:void =
    Left := RemoveKey(map{1 => "a", 2 => "b", 3 => "c"}, 2)
    Print(Left[3] or "none")
```

## Common mistakes
- Writing `set M[K] = V` outside `if` (required even for existing keys).
- For a default on a missing key write `M[K] or value`.

## Related
- [array](array.md) / [option](option.md) / [comparison](comparison.md) / [failure](failure.md) / [weak_map](weak_map.md)
