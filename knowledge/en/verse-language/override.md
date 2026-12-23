# override

> Summary: `<override>` replaces a member of a parent class or interface. Parameters stay the same, the return type may be the same or a subtype, and effects cannot grow. Redefining the same shape without `<override>` is V3523.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F<override>():int = 2
X<override>:int = 2
OnBegin<override>()<suspends>:void =
```

## Where it can be used
- Class methods and fields, and methods implementing an interface. Not module-level functions (V3523).

## Rules
| Code | Result |
|---|---|
| `<override>` with the parent's shape | Passes |
| Same shape without `<override>` | V3523 |
| `<override>` on a name the parent lacks / changed parameter types | V3523 |
| Return type narrowed to a subtype | Passes |
| Return type widened to a parent type | V3532 / V3523 |
| `<override>` on a field | Passes (the type may narrow to a subtype) |
| Redeclaring a field without `<override>` | V3532 |
| Fewer effects (`<transacts>` → `<computes>`) | Passes |
| More effects, or adding `<suspends>` / `<decides>` | V3532 / V3523 |
| Restating the access specifier | V3650 |
| A `<final>` member | V3568 |

- Call the parent implementation with `(super:)F()`, only inside the method of the same name ([super](super.md)).
- Methods called by the engine such as `OnBegin` are also written with just `<override>`, adding no other specifier ([native_callable](native_callable.md)).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

animal := class:
    Sound()<computes>:string =
        "..."

dog := class(animal):
    Sound<override>()<computes>:string =
        "woof " + (super:)Sound()
```

## Common mistakes
- Widening effects or the return type, which makes it a different function (V3532 and V3523).
- Restating `<public>` on the override.

## Related
- [final](final.md) / [abstract](abstract.md) / [protected](protected.md) / [effects](effects.md)
- [Inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
