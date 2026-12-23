# subtype (types held as values)

> Summary: Types for holding "a subtype of some type" as a value. There are four, `subtype`, `castable_subtype`, `concrete_subtype` and `castable_concrete_subtype`, differing in whether you can cast with them or construct values.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
T:subtype(base)
T:castable_subtype(base)
T:concrete_subtype(base)
T:castable_concrete_subtype(base)
```

### The four kinds
| Type | Cast with `T[X]` | Construct with `T{}` | Constraint |
|---|---|---|---|
| `subtype(base)` | No | No (V3545) | A non-derived type is V3509 |
| `castable_subtype(base)` | Yes | Unverified | A type without `<castable>` is V3509 |
| `concrete_subtype(base)` | Unverified | Yes | `<abstract>` classes, or fields without defaults, are V3509 |
| `castable_concrete_subtype(base)` | Yes | Yes | Both of the above |

## Rules
- Written with parentheses (`subtype[a]` is V3511).
- A class implementing an interface can be passed to `subtype(i)`. `subtype(comparable)` also takes int.
- Type values cannot be compared with `=` or used as map keys (V3509).
- A `castable_subtype` cast succeeds only when the actual type is T.
- `T{}` works only when `T` is a **field** of a class. Received as a function parameter it is V3545 in a UEFN build (the type checker lets it through).
- `T{}` cannot specify fields (V3552).
- The class you store needs `<concrete>`. Without it a UEFN build reports V3509 even if every field has a default (the type checker lets it through).
- `@editable` cannot use `castable_subtype` (V3604).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

weapon := class<abstract><castable>:
    Name():string

blade := class<concrete>(weapon):
    Name<override>():string =
        "blade"

# T must be a field: a function parameter cannot be used as T{}
weapon_maker := class:
    T:concrete_subtype(weapon)
    Make()<transacts>:weapon = T{}

Matches(T:castable_subtype(weapon), W:weapon)<decides><transacts>:void =
    T[W]
```

## Common mistakes
- Trying `T{}` with a `subtype` value (V3545).
- Trying to cast an `any` value with `T[X]` (V3509 for `subtype`).

## Related
- [type](type.md) / [class](class.md) / [interface](interface.md) / [castable](castable.md) / [concrete](concrete.md)
- [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
