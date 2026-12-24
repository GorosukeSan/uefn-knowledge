# keyframe_delta

> 要約: キーフレームの絶対位置ではなく差分（デルタ）で指定する構造体。初期位置を基準に扱えるようにする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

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
| `DeltaLocation` | `DeltaLocation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | `creative_prop`の目標位置。cm単位のワールド空間の座標で、`creative_prop`の初期位置が座標(0,0)となる。`DeltaTransform`の平行移動に加算される。 |
| `DeltaRotation` | `DeltaRotation<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}` | `creative_prop`の目標の回転。回転は`creative_prop`の開始時の回転を基準にする。先にこれを適用し、続けて`DeltaTransform`の回転を適用する。 |
| `DeltaScale` | `DeltaScale<native><public>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}` | `creative_prop`の目標の大きさ。大きさは`creative_prop`の開始時のScaleに掛け合わされる。`DeltaTransform`の大きさとも掛け合わされる。 |
| `DeltaTransform` | `DeltaTransform<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | `creative_prop`の目標のtransformの差分（ワールド空間、cm単位）。他の差分と組み合わされ、平行移動は`DeltaLocation`に加算、回転は`DeltaRotation`の後に適用、大きさは`DeltaScale`に掛け合わされる。 |
| `Time` | `Time<native><public>:float` | `creative_prop`が前のフレームからこのフレームまでアニメーションする時間（秒）。 |
| `Interpolation` | `Interpolation<native><public>:cubic_bezier_parameters = external {}` | この`keyframe_delta`の補間方法。標準の補間の選択肢は`InterpolationTypes`を参照。独自の補間を作るには`cubic_bezier_parameters`を参照。標準は`InterpolationTypes.Linear`。 |
