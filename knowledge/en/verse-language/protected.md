# protected

> Summary: `<protected>` is usable only from the defining class or interface and its subclasses.
> Applies to: UEFN v44.10

## Syntax
```verse
X<protected>:int = 1
F<protected>():void = {}
c := class<protected>:
```

## Where it can be used
| Place | Allowed |
|---|---|
| Class and interface members | Yes |
| A class constructor (`class<protected>`) | Yes |
| Module-level definitions, type aliases | No (V3594) |
| Struct members | No (V3594) |

## Rules
| Code | Result |
|---|---|
| Subclass reading a parent's `<protected>` | Passes |
| Subclass reading `O.X` on another instance of the parent type | Passes |
| `O.X` from outside, or `b{X := 2}` at construction | V3593 (also inside the same module) |
| `X<protected>:int` with no default | V3593 (callers could not supply it) |
| `c{}` of a `class<protected>` from outside | V3593, also inside the same module (constructing a subclass passes) |
| `struct<protected>`, `interface<protected>` | V3594 |
| Restating the specifier on an override | V3650 |

- An overridden member stays protected in the subclass.
- `var<protected> X<public>` can be read from outside and written by subclasses.
- Use it for hooks a subclass fills in, or state only subclasses change. Without subclasses, use `<private>`.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

base_counter := class:
    var<protected> Value<public>:int = 0
    Step<protected>()<computes>:int = 1

fast_counter := class(base_counter):
    Advance<public>()<transacts>:void =
        # Protected members are visible in subclasses
        set Value += Step() * 2

Read(Counter:fast_counter)<reads>:int =
    Counter.Value
```

## Common mistakes
- Putting it on a module-level definition (V3594).
- Restating `<protected>` or `<public>` on an override (V3650).

## Related
- [private](private.md) / [public](public.md) / [internal](internal.md) / [override](override.md)
- [Inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
