# camera_modifier_stack.Evaluate

> Summary: Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
Evaluate<native><override>(InValue:camera_state)<reads>:camera_state
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Empty → stack +100 and +10 → Cancel the first (input Up=1)` → `empty=(L=0.000000,U=1.000000,F=0.000000) two=(L=0.000000,U=1.000000,F=0.000000) afterCancelFirst=(L=0.000000,U=1.000000,F=0.000000)`
