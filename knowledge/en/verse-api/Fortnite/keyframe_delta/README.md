# keyframe_delta

> Summary: One step of a prop's movement: how far to go from where it is, and how many seconds to take.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation`

## How to use it
You write the difference from the previous position, not the coordinates of the goal, so the same movement works for a prop placed anywhere.

This is an elevator that goes up, waits, and comes down again and again.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/SpatialMath }

StartElevator(Platform:creative_prop, Height:float):void =
    Rise := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := Height}}
        Time := 3.0
        Interpolation := InterpolationTypes.EaseInOut
    Hold := keyframe_delta{Time := 2.0}
    Lower := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := -Height}}
        Time := 3.0
        Interpolation := InterpolationTypes.EaseInOut
    if (Controller := Platform.GetAnimationController[]):
        Controller.SetAnimation(array{Rise, Hold, Lower, Hold}, ?Mode := animation_mode.Loop)
        Controller.Play()
```

For the wait, leave out the movement and give only `Time`.

## Behavior and notes
### Two places to write the movement
`DeltaTransform` uses the types from `/Verse.org/SpatialMath`. `DeltaLocation`, `DeltaRotation` and `DeltaScale` use the older ones from `/UnrealEngine.com/Temporary/SpatialMath`. In new code, `DeltaTransform` is all you need.

If you fill in both, they are combined: positions add up, scales multiply, and `DeltaRotation` is followed by the rotation in `DeltaTransform`. Neither is ignored, so check here if a prop moves twice as far as expected.

### Directions follow the world
Movement uses the world axes, not the direction the prop faces. To slide a door placed at an angle along its own side, rotate the movement by the prop's rotation first.

## Declaration
```verse
# Instead of specifying the actual keyframe positions, we specify the keyframe *deltas*. This allows us to treat the initial position of the prop as keyframe 0 and avoid the question of how to get the prop to its initial location. For a `animation_mode.Loop` animation, the net rotation and translation must both be zero. Each delta is interpreted as a world-space transformation to be concatenated onto the previous transform(s).
keyframe_delta<native><public> := struct:
    # Target position of the `creative_prop`. This is a world-space coordinate in cm, with the initial position of the `creative_prop` acting as coordinate (0,0). It is added to the translation of `DeltaTransform`.
    DeltaLocation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

    # Target rotation for the `creative_prop`. Rotations are relative to the starting rotation of the `creative_prop`. It is applied first, followed by the rotation of `DeltaTransform`.
    DeltaRotation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}

    # Target scale for the `creative_prop`. Scale is multiplicative to the starting Scale of the `creative_prop`. It is multiplied with the scale of `DeltaTransform`.
    DeltaScale<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

    # Target transform delta for the `creative_prop`, in world space and cm. It is combined with the other deltas: the translation is added to `DeltaLocation`, the rotation is applied after `DeltaRotation`, and the scale is multiplied with `DeltaScale`.
    DeltaTransform<native><public>:(/Verse.org/SpatialMath:)transform = external {}

    # Time in seconds the `creative_prop` should animate between its last frame and this frame.
    Time<native><public>:float

    # Interpolation mode for this `keyframe_delta`. See `InterpolationTypes` for standard interpolation options. See `cubic_bezier_parameters` for authoring custom interpolations.
    # Default = `InterpolationTypes.Linear`
    Interpolation<native><public>:cubic_bezier_parameters = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DeltaTransform` | `transform` | Change in position, rotation and scale (`/Verse.org` type) |
| `Time` | `float` | Seconds to take |
| `Interpolation` | `cubic_bezier_parameters` | How the speed changes. Constant if left out |
| `DeltaLocation` | `vector3` | Change in position (older type, cm) |
| `DeltaRotation` | `rotation` | Change in rotation (older type) |
| `DeltaScale` | `vector3` | Scale multiplier (older type) |

## Related
- [animation_controller](../animation_controller/README.md)
- [InterpolationTypes](../InterpolationTypes/README.md)
- [cubic_bezier_parameters](../cubic_bezier_parameters/README.md)
