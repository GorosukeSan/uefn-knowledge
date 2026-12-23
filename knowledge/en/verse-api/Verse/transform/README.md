# transform

> Summary: A combination of scale, rotation, and translation, applied in that order.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@import_as("/*.FVTransform")
# A combination of scale, rotation, and translation, applied in that order.
transform<native><public> := struct<concrete><computes><predicts><uht_comparable>:
    @editable
    # The location of this `transform`.
    Translation<native><predicts><public>:vector3 = external {}

    @editable
    # The rotation of this `transform`.
    Rotation<native><predicts><public>:rotation = external {}

    @editable
    # The scale of this `transform`.
    Scale<native><predicts><public>:vector3 = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Translation` `@editable` | `Translation<native><predicts><public>:vector3 = external {}` | The location of this `transform`. |
| `Rotation` `@editable` | `Rotation<native><predicts><public>:rotation = external {}` | The rotation of this `transform`. |
| `Scale` `@editable` | `Scale<native><predicts><public>:vector3 = external {}` | The scale of this `transform`. |

## Fields and defaults
| Field | Type | Default |
|---|---|---|
| `Translation` | vector3 | `vector3{Forward:=0.0, Left:=0.0, Up:=0.0}` |
| `Rotation` | rotation | `IdentityRotation()` |
| `Scale` | vector3 | `vector3{Forward:=1.0, Left:=1.0, Up:=1.0}` (`@units("x")`) |
- The type is a struct of `<concrete><computes><uht_comparable>`. Unlike vector3, it is not `<persistable>` (v43.12 digest).

## Order of application (composition order)
- The order is scale (component-wise) → rotation → translation (digest description: "scale, rotation, and translation, applied in that order").
- Scale is applied to the local axes before rotation. For example: applying (L=1) to `Scale = (F2, L3, U1)`, `Rotation = Up axis 90 degrees` and `Translation = (F100)` makes L 3 times larger → rotated, −Forward 3 → added, `Forward = 97` (`t12_vec_rot_tf`).

## Operations and functions (`/Verse.org/SpatialMath`, v43.12 digest)
| Form | Result | Effect |
|---|---|---|
| `V * T` (vector3 × transform) | A vector3 scaled → rotated → translated | `<reads>` |
| `ToString(T)` | `{Translation = …, Rotation = …, Scale = …}` | `<reads>` |
- The `/UnrealEngine.com` version has `TransformVector` and `TransformVectorNoScale` (→ [UnrealEngine/transform](../../UnrealEngine/transform/README.md), [TransformVector](../../UnrealEngine/SpatialMath/TransformVector.md)). To convert between the two transforms, use [FromTransform](../../UnrealEngine/SpatialMath/FromTransform.md).
- The entity's position is held in this type by `transform_component` of `/Verse.org/SceneGraph` and others.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of transform{} and ToString` → `default translation=(L=0.000000,U=0.000000,F=0.000000) scale=(L=1.000000,U=1.000000,F=1.000000) identityRot=true str={Translation = {Forward = 0.000000, Left = 0.000000, Up = 0.000000}, Rotation = {Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}, Scale = {Forward = 1.000000, Left = 1.000000, Up = 1.000000}}`
- Partially verified (v44.00, in the editor): `Apply a transform with Translation F+100, Yaw 90, and Scale 2 to the point (F=1) (is the order scale → rotate → translate?)` → `point(F=1)*T=(L=-2.000000,U=0.000000,F=100.000000)`

## Notes
- `transform{}` is the "do nothing" transform (`V * transform{} = V`).
- `Scale` is a per-component scale and is applied to the axes before rotation (local axes).
- Composing and inverting transforms is not available as of v43.12.

## Example
```verse
using { /Verse.org/SpatialMath }

MakeTf()<reads>:transform =
    transform:
        Translation := vector3{Forward := 100.0}
        Rotation := MakeRotationDegrees(vector3{Up := 1.0}, 90.0)
        Scale := vector3{Forward := 2.0, Left := 2.0, Up := 2.0}

# transform どうしの * は v43.12 時点では無いので、順に当てる
ApplyBoth(V:vector3, Inner:transform, Outer:transform)<reads>:vector3 = (V * Inner) * Outer
```
