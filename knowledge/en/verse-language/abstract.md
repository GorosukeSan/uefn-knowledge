# abstract

> Summary: `abstract` marks a base class that cannot be instantiated and may declare methods without a body. Instantiating it is error V3571; a missing implementation is V3591.
> Applies to: UEFN v44.10

## Syntax
```verse
shape := class<abstract>:
    Area():int                 # no body
```

## Where it can be used
| Place | Allowed |
|---|---|
| class | Yes |
| struct / interface | No (V3596) |
| function | No (V3596; a function without a body is what makes a method abstract) |

## Rules
- Instantiating an `<abstract>` class with `shape{}` is V3571.
- A non-abstract class that declares a method without a body is V3591. So is a non-abstract subclass that does not implement an abstract method. A subclass that is also `<abstract>` does not have to.
- `<abstract>` is not inherited. A subclass without it can be instantiated once every abstract method is implemented.
- Fields without a default are allowed. Give the value when creating the subclass, or `<override>` it there.
- It can be used as a type: parameters, arrays, `subtype(shape)`, `concrete_subtype(shape)`. Storing `shape` itself in `concrete_subtype(shape)` is V3509.
- Interface methods can omit the body without any specifier.
- When the parent has a body, the child's override can call it with `(super:)F()`.

| Code | Result |
|---|---|
| Implementing without `<override>` | V3523 |
| Implementing with fewer effects (`<transacts>` to `<computes>`) | Compiles |
| Implementing with more effects (`<computes>` to `<transacts>`) | V3523, V3532 and V3591 together |
| Calling a parent method that has no body with `(super:)F()` | V3612 |
| A `<constructor>` function that creates the `<abstract>` class | V3571. Write it for the subclass |

## Combinations
| Combination | Result |
|---|---|
| `<castable>`, `<unique>` | Compiles |
| `<final>` | Compiles, but the class can be neither derived nor instantiated |
| `<concrete>` | V3632 |
| On a subclass of a `<concrete>` class | V3632 |
| On a direct subclass of `component` | Needs `<final_super>` too (V3680) |

`creative_device` and `entity` are `<concrete>`, so `class<abstract>(creative_device)` is not possible. Put the shared part of devices in an interface, or in an `<abstract>` class that the device holds in a field. The UE6 development compiler accepts the fourth row.

## Publishing
- After publishing, removing `<abstract>` is compatible; adding it is not ([publish compatibility](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

shape := class<abstract>:
    # Every subclass must implement this
    Area()<computes>:int

square := class(shape):
    Side:int = 2

    Area<override>()<computes>:int =
        Side * Side

shape_demo_device := class(creative_device):
    # Accepts any subclass through the base type
    Total(Shapes:[]shape)<transacts>:int =
        var Sum:int = 0
        for (Item : Shapes):
            set Sum += Item.Area()
        Sum

    OnBegin<override>()<suspends>:void =
        Print("total={Total(array{square{}, square{Side := 3}})}")
```

## Common mistakes
- Trying to instantiate an abstract class (V3571).
- Writing a method without a body in a non-abstract class (V3591).

## Related
[final](final.md) / [concrete](concrete.md) / [castable](castable.md) / [override](override.md) / [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
