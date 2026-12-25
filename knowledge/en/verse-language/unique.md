# unique

> Summary: `<unique>` on a class or interface lets `=` test for the same instance, and allows map keys.
> Applies to: UEFN v44.10

## Syntax
```verse
c := class<unique>:
i := interface<unique>:
```

## Where it can be used
| Place | Allowed |
|---|---|
| class, interface | Yes |
| struct, enum | No (V3596) |
| A parametric class (`box(t:type) := class<unique>:`) | Yes |

## Rules
| Code | Result |
|---|---|
| `A = B` or map key with a non-unique class | V3509 |
| A class implementing a `<unique>` interface | Comparable |
| A `<unique>` subclass of a non-unique parent | Comparable through the subclass type; V3509 through the parent type |
| `=` between two `?token` values | Comparable |
| Combined with `<persistable>` | V3664 |
| Constructing in a `<computes>` function | V3512. Construct it in a `<transacts>` function. With `class<unique><allocates>`, an `<allocates>` function is enough |
| `class<unique><computes>` | V3512. Write `class<unique><computes><allocates>` |
| Module-level constant `Main:token = token{}` | V3512 with `<unique>` alone, passes with `class<unique><allocates>` |

- Subclasses inherit unique.
- A unique instance written as a field default is a separate instance for each constructed object.
- After publishing, `<unique>` can be added but not removed.
- `agent`, `player`, `fort_character` and others have it. `entity` and `component` are comparable too. `creative_device` does not have it, so `=` between two devices is V3509.
- Use it to tell individuals apart (keys for per-player state, register and unregister). Data where equal values are interchangeable should be a struct.

## Observed behaviour
- The same instance compares equal and a different instance with equal contents does not, also inside `comparable` variables and structs; `Find` and map keys work (v44.10).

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
