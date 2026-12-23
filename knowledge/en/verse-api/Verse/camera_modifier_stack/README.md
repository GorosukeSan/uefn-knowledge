# camera_modifier_stack

> Summary: Modifier stack for camera state.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Modifier stack for camera state.
camera_modifier_stack<native><public> := class(modifier_stack(camera_state)):
    # Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
    Evaluate<native><override>(InValue:camera_state)<reads>:camera_state
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Evaluate](Evaluate.md) | Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order. |

## Behavior summary
- Even creating `camera_modifier_stack{}` in Verse and stacking with `AddModifier`, `Evaluate` returned the input as is (the stacked modifier is not called) (verified (v44.00, in the editor): with 2 stacked and with Up+100).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Left+5 implementing modifier(camera_state) without inheriting camera_modifier, on camera_modifier_stack / generic stack` → `rawInCameraStack=0.000000 rawInGeneric=5.000000 stackIsModifier=f`

## Notes
- The official docs (the modifier stack guide) also say that a class implementing `modifier(camera_state)` directly can be stacked on a camera's stack but has no effect, and that you need to inherit `camera_modifier` (matches the editor results above).
