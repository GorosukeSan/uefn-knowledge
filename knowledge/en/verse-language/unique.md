# unique

> Summary: `<unique>` on a class or interface lets `=` test for the same instance, and allows map keys.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
c := class<unique>:
i := interface<unique>:
```

## Where it can be used
| Place | Allowed |
|---|---|
| class, interface | Yes |
| struct | No (V3596) |

## Rules
| Code | Result |
|---|---|
| `A = B` or map key with a non-unique class | V3509 |
| A class implementing a `<unique>` interface | Comparable |
| Combined with `<persistable>` | V3664 |
| Constructing in a `<computes>` function | V3512 (construction allocates) |

- Subclasses inherit unique.
- A unique instance written as a field default is a separate instance for each constructed object.
- After publishing, a non-unique class cannot become unique (the reverse is fine).
- `agent`, `player`, `fort_character` and others have it. Use it to tell individuals apart (keys for per-player state, register and unregister). Data where equal values are interchangeable should be a struct.

## Observed behaviour
- The same instance compares equal and a different instance with equal contents does not, also inside `comparable` variables and structs; `Find` and map keys work (Verified, v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

token := class<unique>:
    Value:int = 0

Same(A:token, B:token)<computes><decides>:void =
    A = B

# A unique class can be a map key
Lookup(Table:[token]int, Key:token)<computes><decides>:int =
    Table[Key]
```

## Related
- [allocates](allocates.md) / [persistable](persistable.md) / [map](map.md) / [comparison](comparison.md)
