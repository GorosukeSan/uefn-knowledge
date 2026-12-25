# archetype

> Summary: An archetype expression builds a class or struct value by listing field names and values, as in `point{X := 1}`. Omitted fields take their defaults.
> Applies to: UEFN v44.10

## Syntax
```verse
point{X := 1, Y := 2}
point:
    X := 1
    Y := 2
point{let{A := 2}, X := A, Y := A * 2}     # shared intermediate value
```

## Rules
- Fields are written with `:=`. `point{X = 1}` and `point{1}` are V3552 (`X = 1` also reports V3506 when there is no variable `X`); `point()` is V3509.
- Omitting a field without a default is V3600, repeating a field is V3532, an unknown name is V3506.
- One field cannot refer to another by name (`point{X := 1, Y := X}` is V3506). Use [let](let.md) for shared values.
- `set` cannot be written among the fields; put it inside a `block:`. Private fields cannot be set from outside (V3593), and `<final>` fields cannot be set (V3568).
- Methods cannot be replaced (`box{F := 3}` is V3506).
- For a subclass, list the parent's fields in the same place.
- An `<abstract>` class cannot be created (V3571), nor can an interface (V3502). A parametric class needs its type: `box{}` is V3605, write `box(int){}`.
- Fields are evaluated in the order written, which need not be the declaration order. `let:` and `block:` between them also run in that order; using a `let:` value before it is V3506.
- A `block:` in the class itself runs after all the archetype's values are set.
- A value may be a failable expression. In `score{Value := Scores[0]}`, creation fails when `Scores[0]` fails, so use it in an `if` condition or a `<decides>` function (V3512 elsewhere).
- Calling a `<suspends>` function in a value is V3512. Store the result in a variable first.
- Call a `<constructor>` function as `MakePoint(1)`. `MakePoint<constructor>(1)` is only valid inside an archetype or another constructor (V3627 elsewhere).
- Fields written before delegating to a constructor keep their values ([class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)).

## Observed behaviour
- v44.10: fields are evaluated in the order written, not in declaration order.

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
