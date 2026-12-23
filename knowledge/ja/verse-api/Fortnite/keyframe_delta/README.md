# keyframe_delta

> 要約: キーフレームの絶対位置ではなく差分（デルタ）で指定する構造体。初期位置を基準に扱えるようにする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DeltaLocation` | `DeltaLocation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | Target position of the `creative_prop`. This is a world-space coordinate in cm, with the initial position of the `creative_prop` acting as coordinate (0,0). It |
| `DeltaRotation` | `DeltaRotation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}` | Target rotation for the `creative_prop`. Rotations are relative to the starting rotation of the `creative_prop`. It is applied first, followed by the rotation o |
| `DeltaScale` | `DeltaScale<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | Target scale for the `creative_prop`. Scale is multiplicative to the starting Scale of the `creative_prop`. It is multiplied with the scale of `DeltaTransform`. |
| `DeltaTransform` | `DeltaTransform<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | Target transform delta for the `creative_prop`, in world space and cm. It is combined with the other deltas: the translation is added to `DeltaLocation`, the ro |
| `Time` | `Time<native><public>:float` | Time in seconds the `creative_prop` should animate between its last frame and this frame. |
| `Interpolation` | `Interpolation<native><public>:cubic_bezier_parameters = external {}` | Interpolation mode for this `keyframe_delta`. See `InterpolationTypes` for standard interpolation options. See `cubic_bezier_parameters` for authoring custom in |
