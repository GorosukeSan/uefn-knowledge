# SpatialMath.operator'*'

> Summary: One `*` covers three jobs: scaling a length, rotating a direction and combining rotations. It applies from left to right.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SpatialMath`

## What you can multiply
| Code | Result | Typical use |
| --- | --- | --- |
| `V * 2.0`, `2.0 * V` | A `vector3` of a different length | Direction times distance |
| `V * Rotation` | A rotated `vector3` | Turn "forward as seen from it" into a world direction |
| `A * B` (two rotations) | A rotation that applies A, then B | Add another turn to an orientation |
| `V * Transform` | A `vector3` after scale, rotation and translation | Turn a position relative to something into a world position |
| `V * W` | Component-wise product | Scale each axis differently |

The `vector3` always goes on the left. `Rotation * V` does not exist and is a compile error.

## Order of rotations
`A * B` means "rotate by A, then by B". Matrix conventions often apply from the right, so check the order when porting from another engine.

When you add a turn to an orientation, the side you write it on decides the axis.

| Code | Turns around |
| --- | --- |
| `Turn * Current` | The object's own axis |
| `Current * Turn` | The world axis (the parent's axis for values from `GetLocalTransform`) |

For something standing upright that only turns left and right, both give the same result. The difference shows on tilted objects.

## How to use it
This component keeps a tilted coin spinning around its own axis.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

tilted_coin_component<public> := class<final_super>(component):

    # Degrees per second
    @editable
    DegreesPerSecond:float = 90.0

    OnSimulate<override>()<suspends>:void =
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            Step := MakeRotationDegrees(vector3{Up := 1.0}, DegreesPerSecond * (Now - LastTime))
            set LastTime = Now
            Current := Entity.GetLocalTransform()
            NewTransform := transform:
                Translation := Current.Translation
                Rotation := Step * Current.Rotation
                Scale := Current.Scale
            Entity.SetLocalTransform(NewTransform)
```

Changed to `Current.Rotation * Step`, the coin wobbles around a vertical pole while staying tilted. To compare the two in a level, place the coin at a slight tilt.

## Behavior and notes
- The number must be a `float`. `V * 2` is not accepted.
- The v44.10 digest has no `*` for two `transform` values. Apply them in order: `(V * Inner) * Outer`.
- Undoing goes in reverse: `(A * B).Invert()` is the same as `B.Invert() * A.Invert()`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Apply a `PreRotation` to `PostRotation` as `v * PreRotation * PostRotation`.
(/Verse.org/SpatialMath:)operator'*'<native><public>(PreRotation:rotation, PostRotation:rotation)<reads><converges><predicts>:rotation

@vm_no_effect_token
# Makes a `vector3` by applying `Rotation` to `Vector`.
(/Verse.org/SpatialMath:)operator'*'<native><public>(Vector:vector3, Rotation:rotation)<reads><converges><predicts>:vector3

# Makes a `vector3` by applying `InTransform` to `InVector`.
(/Verse.org/SpatialMath:)operator'*'<public>(InVector:vector3, InTransform:transform)<reads><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise multiplication of `Left` and `Right`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by multiplying the components of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:vector3, Right:float)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by multiplying the components of `Right` by `Left`.
(/Verse.org/SpatialMath:)operator'*'<public>(Left:float, Right:vector3)<computes><predicts>:vector3 = external {}
```

## Related
- [rotation](../rotation/README.md)
- [transform](../transform/README.md)
