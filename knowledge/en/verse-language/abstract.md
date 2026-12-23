# abstract

> Summary: `abstract` marks a base class that cannot be instantiated and may declare methods without a body. Instantiating it is error V3571; a missing implementation is V3591.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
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
- Combining it with `<concrete>` is V3632. Combining it with `<final>` compiles (a class that can be neither derived nor instantiated; `Build-verified`, v44.10).
- Interface methods can omit the body without any specifier.
- When the parent has a body, the child's override can call it with `(super:)F()`.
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
