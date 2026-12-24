# camera_modifier_stack

> Summary: The type for an ordered stack of camera modifiers. Normally you do not create one, but add to a stack the camera already has.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Add modifiers to `CameraModifiers` of a [camera_component](../camera_component/README.md), or to one of the three stacks of the [camera_director_component](../camera_director_component/README.md).

## How to use it
```verse
# Follow is a follow modifier, LiftUp shifts the camera up
Camera.CameraModifiers.AddModifier(Follow)
LiftHandle := Camera.CameraModifiers.AddModifier(LiftUp)
# Remove only LiftUp
LiftHandle.Cancel()
```

Modifiers run in the order you added them. The same ones in a different order give a different result.

## Behavior and notes
- When a `camera_modifier_stack{}` created in Verse was evaluated with `Evaluate`, the added modifiers were not used and the input came back unchanged (v44.00).
- It accepts any `modifier(camera_state)`, but only classes derived from [camera_modifier](../camera_modifier/README.md) affect a camera.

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
| Function | Description |
| --- | --- |
| `Evaluate` | Returns the given state after applying each modifier in order. The camera calls it, so you do not. |

## Related
- [camera_modifier](../camera_modifier/README.md)
- [camera_state](../camera_state/README.md)
