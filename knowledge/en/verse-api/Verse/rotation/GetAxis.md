# rotation.GetAxis

> Summary: Makes a `vector3` from the axis of `rotation` for an right-handed angle. If `rotation` is nearly identity, this will return the +Forward axis. See also `GetAngleRadians`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation` for an right-handed angle.
# If `rotation` is nearly identity, this will return the +Forward axis. See also `GetAngleRadians`.
(Rotation:rotation).GetAxis<native><public>()<reads><converges><predicts>:vector3
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<converges>`: A pure computation that always terminates
- Extension function: call `X.GetAxis(...)` on a value of `rotation`

## Specification
  - `GetRotationAxis()` is the normalized (X, Y, Z) of the quaternion. When the length is almost 0 (a rotation close to identity), it returns the UE (1, 0, 0).
- For a rotation close to identity, UE's (1,0,0) is flipped, so it becomes **-Forward** (L=0, U=0, F=-1). This is the opposite of the "+Forward" in the digest description (Partially verified: editor record).
- The axis and angle are not normalized to 0 to 180 degrees. The axis direction used at creation is kept as is, and the angle is 0 to 360 degrees via [GetAngleRadians](GetAngleRadians.md). Created with -90 degrees, the axis flips and the angle is 90; created with 270 degrees, the axis stays and the angle is 270.
- Even for a rotation built with an axis whose length is not 1, the returned axis has length 1.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAxis() of Yaw +90 / Yaw -90 / Pitch +90 / Identity` → `yaw90=(L=0.000000,U=-1.000000,F=0.000000) yawM90=(L=0.000000,U=1.000000,F=0.000000) pitch90=(L=-1.000000,U=0.000000,F=0.000000) identity=(L=0.000000,U=0.000000,F=-1.000000)`
- Partially verified (v44.00, in the editor): `GetAxis() of a rotation made with axis (L=1,U=1) (before normalization) and 60 degrees` → `(L=0.707107,U=0.707107,F=0.000000)`
- Partially verified (v44.00, in the editor): `Another way to build: make the identity rotation with axis angle 0 / Euler 0 / YPR 0 / Yaw 360 / R*R.Invert / MakeShortestRotationBetween / Slerp and GetAxis (also very small angles)` → `axisAngle0=(L=0.000000,U=0.000000,F=-1.000000) euler000=(L=0.000000,U=0.000000,F=-1.000000) ypr000=(L=0.000000,U=0.000000,F=-1.000000) yaw360=(L=0.000000,U=0.000000,F=-1.000000) Q*Qinv=(L=0.000000,U=0.000000,F=-1.000000) shortest(Up,Up)=(L=0.000000,U=0.000000,F=-1.000000) slerp(id,id)=(L=0.000000,U=0.000000,F=-1.000000) tiny0.001deg=(L=0.000000,U=0.000000,F=-1.000000) tiny0.00001deg=(L=0.000000,U=0.000000,F=-1.000000)`
- Partially verified (v44.00, in the editor): `From a different direction: rebuild the rotation from the axis and angle of Yaw 90 and look at the distance. GetAxis of Up axis ±90. Also look at the orientation applied to the forward vector` → `yaw90 axis=(L=0.000000,U=-1.000000,F=0.000000) rebuiltDistance=0.000000 | up+90 axis=(L=0.000000,U=1.000000,F=0.000000) deg=90.000000 | up-90 axis=(L=0.000000,U=-1.000000,F=0.000000) deg=90.000000 | by vector: fwd*yaw90=(L=-1.000000,U=0.000000,F=0.000000) fwd*up+90=(L=1.000000,U=0.000000,F=0.000000)`

## Notes
- The axis of Identity is (L=0, U=0, F=-1). The axis of Yaw +90 degrees is -Up, and that of Yaw -90 degrees is +Up.
- The axis of the identity rotation is -Forward. This is the opposite of the digest description (+Forward), so do not use the axis direction to test for identity. To test for identity, check whether `GetAngleDegrees()` is close to 0 or 360.
- A 360-degree rotation (the quaternion is multiplied by -1) returns axis -Forward and angle 360.

## Example
```verse
using { /Verse.org/SpatialMath }

# 軸と角度を読んで作り直す（同じ回転になる）
Rebuild(R:rotation)<reads>:rotation = MakeRotationRadians(R.GetAxis(), R.GetAngleRadians())
```
