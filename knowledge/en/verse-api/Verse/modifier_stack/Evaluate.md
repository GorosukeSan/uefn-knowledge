# modifier_stack.Evaluate

> Summary: Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
Evaluate<override>(InValue:t)<reads>:t = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate 3 with an empty stack, and with ×2 → +1 → +1` → `empty(3)=3 mul2_add1_add1(3)=8`
- Partially verified (v44.00, in the editor): `Put a modifier_stack into another stack as a modifier` → `nested (3+1)*10=40`
