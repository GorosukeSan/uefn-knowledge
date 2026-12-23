# camera_modifier

> Summary: Base class for objects that can modify the output state of a camera.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Base class for objects that can modify the output state of a camera.
camera_modifier<native><public> := class(modifier(camera_state)):
    Evaluate<override><native_callable>(InValue:camera_state)<reads>:camera_state = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## Behavior summary
- `Evaluate` of `camera_modifier{}` (the base) returns the input as is (RenderLocation, rotation, OrthographicProjectionWidth, PhysicalCameraWeight, Near and ProjectionMode, all of them) (verified (v44.00, in the editor)).
- When creating a new `camera_state{...}` in a derived Evaluate, unspecified fields return to their defaults (OrthographicProjectionWidth 77 → 1000). Copy the fields you want to keep from the input or use `CloneCameraState` (partially verified (v44.00, in the editor)).

## Notes
- Official docs (https://dev.epicgames.com/documentation/fortnite/build-reusable-steps-with-the-modifier-stack-api-in-fortnite ; not tested in the editor): if you derive `camera_modifier` on a camera and override `Evaluate` in Verse, that camera is computed only on the server and the result is replicated to players. It may feel less responsive than a camera built only with Fortnite's standard modifiers.
- The same official docs: stacking on a camera's stack a class that implements `modifier(camera_state)` directly without inheriting `camera_modifier` can be stacked but has no effect. Inherit `camera_modifier` (matches the editor result for `camera_modifier_stack` above).
