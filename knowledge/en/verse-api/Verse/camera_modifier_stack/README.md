# camera_modifier_stack

> Summary: Modifier stack for camera state.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Modifier stack for camera state.
camera_modifier_stack<native><public> := class(modifier_stack(camera_state)):
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Evaluate](Evaluate.md) | Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order. |

## Notes
- Experimental (`@experimental`) feature.
