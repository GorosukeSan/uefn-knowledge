# map (`[k]v`)

> Summary: `[k]v` is a value-type table from keys to values. It keeps insertion order, and `M[K]` fails for a missing key. `set M[K] = V` must be in a failure context. Removing a key with `set M[K] : false` is not available as of UEFN v44.10.
> Applies to: UEFN v44.00

## Syntax
```verse
var Scores:[string]int = map{"Ada" => 10}
if (set Scores["Bob"] = 5) {}          # add or update
Score := Scores["Ada"] or 0            # read; 0 when the key is missing
for (Name -> Value : Scores):
    Print("{Name}={Value}")
```

- Literal `map{1 => "a", 2 => "b"}`, empty `M:[string]int = map{}`. Mixing value or key types yields a common type.
- Read with `M[K]` (can fail). For a default on a missing key write `M[K] or value`. `for (K -> V : M)` iterates keys and values, `for (V : M)` values only.
- Add or update with `set M[K] = V`. Outside a failure context it is V3512.
- There is no `M + N` (V3509). Concatenate with `ConcatenateMaps(A, B)`.

## Rules
### Key types
| Type | Allowed |
|---|---|
| int, float, rational, logic, char, char32, string, enum, `comparable` | Yes |
| `class<unique>` and its subclasses, `interface<unique>`, `agent`, `player`, `entity`, `component`, `team` | Yes |
| option, tuple, struct | Yes, when everything inside can be a key |
| Arrays other than string, maps | No (V3502 "not yet implemented") |
| Anything containing an array or map (`?[]int`, `tuple([]int, int)`, a struct with a `[]int` field) | No (V3502) |
| Ordinary classes and interfaces, `any`, `type`, functions, `message`, `weak_map`, `creative_device` and its subclasses | No (V3509) |

V3502 types can be compared with `=` but cannot be keys yet. V3509 types cannot be compared either. In place of an array key, use a tuple or struct when the length is fixed, or build a string.

### What compiles
`M` is a `var M:[int]int`.

| Code | Result |
|---|---|
| `set M[1] += 1` | Compiles. Fails when the key is missing |
| `set M[1] = M[2]` | V3502. Bind `X := M[2]` first, then `set M[1] = X` |
| `set M = map{}` | Compiles. The map is emptied |
| `set M["a"] = 1` | V3509 |
| `M["a"]` (reading) | Warning V2017, and it always fails |
| `M:[int]int = false`, `= array{}` | V3509. Write `map{}` for an empty map |
| `map{0 => A[0]}` | Compiles. If `A[0]` fails, the whole map fails |
| A failable key such as `map{(0=1) => 1}` | V3502 |
| `set M[1].X = 5` (struct value) | Compiles for a `struct<computes>`, V3509 otherwise. Fails when the key is missing |

To start counting from a missing key, do not use `+=`. In a failure context, write:

```verse
Current := M[1] or 0
set M[1] = Current + 1
```

### Order and values
- Order is insertion order. `set` on an existing key keeps its position.
- For duplicate keys in a literal, the later pair wins in both value and position: `map{1 => "a", 2 => "b", 1 => "c"}` is ordered `2 => "b"`, `1 => "c"`. `ConcatenateMaps(A, B)` is the same: a key in both takes B's value and B's position. Only `set` keeps the old position.
- `=` also compares order: same contents in a different order are not equal.
- It is a value: after `N := M`, changing M does not change N.
- float keys follow the rules of `=` (`0.0` and `-0.0` are the same; NaN finds NaN).
- A nested `set H["x"][2] = 2` fails if the outer key is missing.
- Additions in a failure context are rolled back on failure.
- Adding while iterating with `for` does not change the number of iterations.
- `set M[K] : false` is a feature under development in UE6. In UEFN v44.10 it is a compile error (V3502 or V3549). Rebuild the map as in `RemoveKey` below.

## Observed behaviour
The following hold in a UEFN live session (v44.00).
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
- Writing `set M[K] = V` outside a failure context (one is required even for existing keys).

## Related
- [array](array.md) / [option](option.md) / [comparison](comparison.md) / [failure](failure.md) / [weak_map](weak_map.md)
