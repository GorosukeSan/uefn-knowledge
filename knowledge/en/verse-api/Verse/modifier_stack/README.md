# modifier_stack

> Summary: Holds adjustments to a value ([modifier](../modifier/README.md)) in order and applies them together. Use it for values that gear and temporary boosts change.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
If you overwrite the attack value directly, getting back to the original when a boost ends is hard. With a stack the base value stays as it is, and removing the expired adjustment gives the right value again.

Health damage and cameras come with stacks of their own. For those, add to the existing [health_adjustment_modifier_stack](../../UnrealEngine/health_adjustment_modifier_stack/README.md) or [camera_modifier_stack](../camera_modifier_stack/README.md) and do not create one.

## How to use it
An attack value that gear adds to and items multiply.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

flat_bonus<public> := class(modifier(float)):
    Amount<public>:float = 0.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue + Amount

multiplier_bonus<public> := class(modifier(float)):
    Rate<public>:float = 1.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue * Rate

attack_stats_component<public> := class<final_super>(component):
    @editable
    BaseAttack<public>:float = 10.0

    # Separate stacks for adding and multiplying, so the order of adding does not change the result
    FlatBonuses<public>:modifier_stack(float) = modifier_stack(float){}
    Multipliers<public>:modifier_stack(float) = modifier_stack(float){}

    GetAttack<public>()<reads>:float =
        Multipliers.Evaluate(FlatBonuses.Evaluate(BaseAttack))

    # Multiplies attack by Rate for Seconds. Goes back even when cut short
    HoldMultiplier<public>(Rate:float, Seconds:float)<suspends>:void =
        Buff := Multipliers.AddModifier(multiplier_bonus{Rate := Rate})
        defer:
            Buff.Cancel()
        Sleep(Seconds)
```

When a sword is equipped, add it with `Handle := FlatBonuses.AddModifier(flat_bonus{Amount := 5.0})`; when it is put away, call `Handle.Cancel()`. The code that uses a boost item calls `HoldMultiplier(1.5, 10.0)`. Using two in a row stacks both for 2.25 times, and each one ends at its own time.

Call `GetAttack()` every time you need the value. A stored result does not notice that a boost has ended.

## Behavior and notes
### The order changes the result
Each modifier receives the result of the one before it, in the order they were added. In v44.00, 3 with "add 1" and then "times 2" gave 8. The other way round it is 7.

A new modifier always goes last; you cannot insert one at the front or in the middle. If you split the stacks and run them in a fixed order as in the sample, it is always "add, then multiply" no matter when each was added. To change the order within one stack, `Cancel` the ones that should come later and add them again.

### Other points
- With nothing on the stack, the value you pass comes back unchanged.
- Calling `Cancel` twice for the same modifier does not affect the others (v44.00).
- A stack is itself a `modifier`, so it can be added to another stack.
- `AddModifier` is `<transacts>`, so if you call it inside an `if` condition that fails, the addition is rolled back.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Modifier stacks provide an ordered application of modifiers.
modifier_stack<native><public>(t:type) := class(modifier(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance_Inherited<private>(:t):tuple(t) = external {}

    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance<private>(:t, :t, :t, :t, :t):tuple(t, t, t, t, t) = external {}

    # Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
    Evaluate<override>(InValue:t)<reads>:t = external {}

    # Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers.
    # Returns a cancelable which can be used to remove Modifier from the stack.
    AddModifier<public>(Modifier:modifier(t))<transacts>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Functions
| Function | Description |
| --- | --- |
| `AddModifier` | Adds to the end. Remove it with `Cancel()` on the return value. |
| `Evaluate` | Returns the value after passing it through every modifier in order. Does not change the stack. |

## Related
- [cancelable](../cancelable/README.md)
