# modifier
> Summary: A common shape for adjustments: take a value, return a changed value. Each "times 1.5" or "plus 5" is one of these.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
In a game where gear and status effects change values, writing everything with `if` becomes unreadable as combinations grow. Make each adjustment a class and stack them in a [modifier_stack](../modifier_stack/README.md): they run in the order you added them and can be removed one by one.

[health_adjustment_modifier](../../UnrealEngine/health_adjustment_modifier/README.md) for health inherits from this too. With only one kind of adjustment, a variable and a multiplication are enough.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Verse }

scale_modifier := class(modifier(float)):
    Scale:float = 1.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue * Scale

add_modifier := class(modifier(float)):
    Bonus:float = 0.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue + Bonus

# Takes an attack of 10 times 1.5, then adds 5. The result is 20
GetAttack()<transacts>:float =
    Sword := scale_modifier{Scale := 1.5}
    Ring := add_modifier{Bonus := 5.0}
    Ring.Evaluate(Sword.Evaluate(10.0))
```

`Evaluate` is `<reads>`, so it cannot change variables. Count things like "ends after three uses" on the calling side.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Implemented by classes to provide a method for modification evaluation.
modifier<native><public>(t:type) := interface<computes>:
    (/Verse.org/Verse/modifier:)Verse_modifier_Variance<private>(:t):tuple(t) = external {}

    Evaluate<native_callable><public>(InValue:t)<reads>:t
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Functions
| Function | Description |
| --- | --- |
| `Evaluate` | Takes a value and returns the changed one. |
| `Verse_modifier_Variance` | Internal to the engine. Cannot be called. |
