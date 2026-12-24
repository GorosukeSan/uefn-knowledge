# modifier_stack.Evaluate

> Summary: Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
Evaluate<override>(InValue:t)<reads>:t = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior in the editor
- v44.00: `Evaluate 3 with an empty stack, and with ×2 → +1 → +1` → `empty(3)=3 mul2_add1_add1(3)=8`
- v44.00: `Put a modifier_stack into another stack as a modifier` → `nested (3+1)*10=40`

## Example
```verse
using { /Verse.org/Simulation }

add_one_modifier := class(modifier(float)):
    Evaluate<override>(InValue:float)<reads>:float = InValue + 1.0

Compute(Stack:modifier_stack(float))<transacts>:float =
    Stack.AddModifier(add_one_modifier{})
    # Value after passing through the stack's modifiers in order
    Stack.Evaluate(10.0)
```
