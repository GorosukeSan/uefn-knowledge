# archetype

> Summary: An archetype expression builds a class or struct value by listing field names and values, as in `point{X := 1}`. Omitted fields take their defaults.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
point{X := 1, Y := 2}
point:
    X := 1
    Y := 2
point{let{A := 2}, X := A, Y := A * 2}     # shared intermediate value
```

## Rules
- Fields are written with `:=`. `point{X = 1}` and `point{1}` are V3552; `point()` is V3509.
- Omitting a field without a default is V3600, repeating a field is V3532, an unknown name is V3506.
- One field cannot refer to another by name (`point{X := 1, Y := X}` is V3506). Use [let](let.md) for shared values.
- `set` is not allowed. Private fields cannot be set from outside (V3593).
- An `<abstract>` class cannot be created (V3571), nor can an interface (V3502).
- Fields are evaluated in the order written, which need not be the declaration order.
- Call a `<constructor>` function as `MakePoint(1)`. `MakePoint<constructor>(1)` is only valid inside an archetype or another constructor (V3627 elsewhere).
- Fields written before delegating to a constructor keep their values ([class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)).

## Observed behaviour
- `Verified` (v44.10): fields are evaluated in the order written, not in declaration order.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

box := class:
    Width:int = 1
    Height:int = 1
    Area:int = 1

box_demo_device := class(creative_device):
    # Shares one let value between fields
    MakeSquare(Side:int)<transacts>:box =
        box:
            let:
                Size := Side
            Width := Size
            Height := Size
            Area := Size * Size

    OnBegin<override>()<suspends>:void =
        Square := MakeSquare(4)
        Print("area={Square.Area}")
```

## Common mistakes
- Using `=` to set a field (V3552).
- Referring to another field (V3506); use `let`.
- Trying to call a function in a field default value (V3582).

## Related
[class](class.md) / [struct](struct.md) / [let](let.md) / [named_argument](named_argument.md) / [constructor](constructor.md) / [Class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)
