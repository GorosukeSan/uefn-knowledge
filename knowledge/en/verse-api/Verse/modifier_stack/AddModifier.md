# modifier_stack.AddModifier

> Summary: Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers. Returns a cancelable which can be used to remove Modifier from the stack.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers.
# Returns a cancelable which can be used to remove Modifier from the stack.
AddModifier<public>(Modifier:modifier(t))<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Stack +1 → x2 in that order and evaluate 3, Cancel +1 (twice)` → `add1_then_mul2(3)=8 afterCancelAdd=6 cancelTwice=6`

## Example
```verse
using { /Verse.org/Simulation }

double_modifier := class(modifier(float)):
    Evaluate<override>(InValue:float)<reads>:float = InValue * 2.0

AddDouble(Stack:modifier_stack(float))<transacts>:cancelable =
    # Can be removed with the returned cancelable
    Stack.AddModifier(double_modifier{})
```
