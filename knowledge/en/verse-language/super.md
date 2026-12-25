# super

> Summary: Call the parent implementation with `(super:)Method()`. `super{}` is something else: it creates a new instance of the parent class.
> Applies to: UEFN v44.10

## Syntax
```verse
Method<override>():void =
    (super:)Method()
Other := super{}
```

## Rules
| Code | Result |
|---|---|
| `(super:)F()` of the same name inside an override | Passes |
| `(super:)H()` of another name, or on a non-override member | V3612 |
| In a field, `X<override>:int = (super:)X + 1` | V3612 |
| `(super:)F()` in the class's `block:` | V3612 |
| The parent method has no body | V3612 |
| Storing it without calling, `G := (super:)F` | V3502 |
| A `<decides>` method | Call with square brackets, `(super:)F[]` |
| A `<suspends>` method | Passes, also inside `sync` and `spawn` |
| `super.F()` | V3506 |
| `super{}` in a class with no parent | V3574 |
| `super{}` when the parent is `<abstract>` | V3571 |
| `super` as a definition name | V3514 |

- `(super:)` runs the parent implementation on the current object; methods it calls resolve to the subclass overrides.
- If the immediate parent does not override the method, the implementation further up is called.
- The return type is the one declared in the parent. If the subclass narrows it, returning `(super:)F()` directly is V3510.
- `super{}` is a different instance from the current object and is treated like creating the parent with `parent{}`. If the parent has no effect specifier, it is V3512 in a `<computes>` method; use it in a method with no specifier or with `<transacts>`.
- `(super:)` also works in an override of a class implementing an interface. When methods of the same name from two interfaces are implemented as `(i:)F<override>` and `(j:)F<override>`, `(super:)F()` in each calls that interface's default implementation.
- Writing `(i:)F()` with an interface name warns V2003 that the parent implementation is not called.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

greeter := class:
    Greet():string =
        "hello"

polite_greeter := class(greeter):
    Greet<override>():string =
        Base := (super:)Greet()
        "{Base}, friend"
```

## Common mistakes
- Thinking `super{}.Greet()` calls the parent (it runs on another instance).
- Writing `super.Greet()`.

## Related
- [class](class.md) / [Self](self.md) / [interface](interface.md) / [override](override.md)
- [Inheritance and override rules](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
