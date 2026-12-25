# override

> Summary: `<override>` replaces a member of a parent class or interface. Parameters stay the same or accept a wider type, the return type may be the same or a subtype, and effects cannot grow. Redefining the same shape without `<override>` is V3523.
> Applies to: UEFN v44.10

## Syntax
```verse
F<override>():int = 2
X<override>:int = 2
OnBegin<override>()<suspends>:void =
```

## Where it can be used
- Methods and fields inherited from a class or interface. Not module-level functions (V3523).

## Rules
| Code | Result |
|---|---|
| `<override>` with the parent's shape | Passes |
| Same shape without `<override>` | V3523 |
| `<override>` on a name the parent lacks / a parameter changed to an unrelated type | V3523 |
| Different parameter types without `<override>` | Passes (an overload) |
| Return type omitted, `F<override>() := 1` | V3542 |
| Return type narrowed to a subtype | Passes |
| Return type widened to a parent type | V3532 / V3523 |
| `<override>` on a field | Passes (the type may narrow to a subtype) |
| Redeclaring a field without `<override>` | V3532 |
| Fewer effects (`<transacts>` → `<computes>`) | Passes |
| More effects, or adding `<suspends>` / `<decides>` | V3532 / V3523 |
| Restating the access specifier | V3650 |
| A `<final>` member | V3568 |
| `F<override><final>()` | Passes (no further overriding below) |
| A parent's `<private>` member, or an internal member of a parent in another module | V3593 |

### What a method may change
| Part | Allowed |
|---|---|
| Name of a positional parameter | Yes |
| Parameter type | Wider only (parent `F(A:dog)`, child `F<override>(A:animal)`). Narrower is V3532 / V3523 |
| Name of a named parameter | No (V3523) |
| Default of a named parameter | A different value, yes. Removing it is V3532 / V3523 |
| Adding or removing a named parameter | Adding one with a default, yes. Removing is V3523 |
| Return type | A subtype. Between `void` and `int`, neither direction |
| `<decides>`, `<suspends>` | May be dropped, not added |
| Effects such as `<transacts>` | May shrink, not grow |

- If the parent is `F()<transacts>`, a child `F<override>()` with no specifier is V3532 / V3523, because a function with no specifier may do more than `<transacts>`. Write `<transacts>` on the child too. The reverse (parent with no specifier, child `<transacts>` or `<computes>`) passes.
- A named default comes from the actual instance's class, even when called through a variable of the parent type.

### What a field may change
| Part | Allowed |
|---|---|
| Default value | Yes. Parent methods read the child's value |
| Type | A subtype, including `int` to `type{X:int where 0 <= X}` |
| Type of a `var` field | No (V3602) |
| Adding or removing `var` | No (V3602) |
| `X<override>:int` with no default | Allowed, but the parent's default is not inherited. Not supplying it at construction is V3600 |
| Type of an `@editable` field | No (V3604) |
| Field to method or method to field | No (V3602) |

### The same method in two parents
If two interfaces, or the parent class and an interface, both have `F()`, a plain `F<override>()` is V3609. Write one for each parent, qualified with its name.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

runner := interface:
    Start():string

timer_like := interface:
    Start():string

stage := class(runner, timer_like):
    (runner:)Start<override>():string =
        "run"

    (timer_like:)Start<override>():string =
        "timer"
```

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
