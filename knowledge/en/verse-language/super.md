# super

> Summary: Call the parent implementation with `(super:)Method()`. `super{}` is something else: it creates a new instance of the parent class.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Method<override>():void =
    (super:)Method()
Other := super{}
```

## Rules
| Code | Result |
|---|---|
| `(super:)F()` of the same name inside an override | Passes |
| `(super:)H()` of another name, or on a non-override member | V3612 |
| `super.F()` | V3506 |
| `super{}` in a class with no parent | V3574 |
| `super` as a definition name | V3514 |

- `(super:)` runs the parent implementation on the current object; methods it calls resolve to the subclass overrides.
- `super{}` is a different instance from the current object and needs `<transacts>`.
- `(super:)` also works in an override of a class implementing an interface. Writing `(i:)F()` with an interface name warns V2003 that the parent implementation is not called.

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
