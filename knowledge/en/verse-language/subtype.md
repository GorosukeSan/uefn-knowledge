# subtype (types held as values)

> Summary: Types for holding "a subtype of some type" as a value. There are four, `subtype`, `castable_subtype`, `concrete_subtype` and `castable_concrete_subtype`, differing in whether you can cast with them or construct values.
> Applies to: UEFN v44.10

## Syntax
```verse
T:subtype(base)
T:castable_subtype(base)
T:concrete_subtype(base)
T:castable_concrete_subtype(base)
```

### The four kinds
| Type | Cast with `T[X]` | Construct with `T{}` | Types accepted |
|---|---|---|---|
| `subtype(base)` | Yes (*) | No (V3545) | `base` and anything derived from it |
| `castable_subtype(base)` | Yes | No (V3545) | Of those, the ones with `<castable>` |
| `concrete_subtype(base)` | Yes (*) | Yes | Of those, the ones with `<concrete>` |
| `castable_concrete_subtype(base)` | Yes | Yes | Of those, the ones with both |

Any other type is V3509. `<castable>` and `<concrete>` are inherited, so a subclass of a marked class is accepted without its own mark.

(*) Compiles in the current UEFN, but is V3678 in the UE6 development compiler, where a class without `<castable>` can also be passed as `castable_subtype(base)`. Prefer `castable_subtype` for parameters used in casts ([castable](castable.md)).

### What `base` can be
| Code | Result |
|---|---|
| `subtype(int)`, `subtype([]int)`, `subtype(any)` | Allowed |
| `castable_subtype(int)`, `concrete_subtype(int)` | V3509. Only a class or an interface |
| `castable_subtype(weapon)` when `weapon` is not `<castable>` | Allowed. Accepts only `<castable>` subclasses |
| `concrete_subtype(weapon)` when `weapon` is `<abstract>` | Allowed. Accepts only `<concrete>` subclasses |
| A parametric class with its type fixed, `concrete_subtype(box(int))` | Allowed |

### Passing between the four
A stricter one passes as a looser one: `castable_concrete_subtype(base)` fits the other three, and `castable_subtype(base)` and `concrete_subtype(base)` fit `subtype(base)`. Passing a `subtype(base)` value as `castable_subtype(base)` is V3509 when `base` is not `<castable>`.

## Rules
- Written with parentheses (`subtype[a]` is V3511).
- A class implementing an interface can be passed to `subtype(i)`. `subtype(comparable)` also takes int.
- Type values cannot be compared with `=` or used as map keys (V3509). They can be stored in arrays, options and `var` fields.
- `T[X]` succeeds when the actual type of `X` is `T` or a subclass of it.
- In `T[X]`, the type of `X` must be a class or an interface. `any` and `comparable` are V3509 with all four kinds.
- To use `T{}`, hold `T` in a **field** of a class. Written directly on a function parameter it is V3545. For a `var` field, store it first with `K := T` and write `K{}` (`T{}` directly is V3512).
- `T{}` cannot specify fields (V3552).
- The class you store needs `<concrete>`. Without it you get V3509 even if every field has a default. The UE6 development compiler accepts both this and a parameter `T{}`.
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
- Trying to cast an `any` value with `T[X]` (V3509).

## Related
- [type](type.md) / [class](class.md) / [interface](interface.md) / [castable](castable.md) / [concrete](concrete.md)
- [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
