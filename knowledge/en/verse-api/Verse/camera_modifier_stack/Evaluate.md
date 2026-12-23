# camera_modifier_stack.Evaluate

> Summary: Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
Evaluate<native><override>(InValue:camera_state)<reads>:camera_state
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions

## Behavior summary
- A `camera_modifier_stack{}` created in Verse ignored the stacked modifiers and returned the input (verified (v44.00, in the editor)).
- `<reads>`, `<native><override>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Empty → stack +100 and +10 → Cancel the first (input Up=1)` → `empty=(L=0.000000,U=1.000000,F=0.000000) two=(L=0.000000,U=1.000000,F=0.000000) afterCancelFirst=(L=0.000000,U=1.000000,F=0.000000)`
- Partially verified (v44.00, in the editor): `Stack Up+100 on camera_modifier_stack{} / modifier_stack(camera_state){} / CameraModifiers of a component and Evaluate (input Up=1)` → `cameraStack=1.000000 genericStack=101.000000 componentStack=2100.000000`
- Partially verified (v44.00, in the editor): `Stack in the order +1 → ×10 and ×10 → +1 and Evaluate (input Up=1. 20 / 11 if passed in stacking order)` → `shiftThenScale=20.000000 scaleThenShift=11.000000`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Preview(Stack:camera_modifier_stack, Source:camera_state)<reads>:camera_state =
    # スタックのすべての modifier を順に通した camera_state
    Stack.Evaluate(Source)
```
