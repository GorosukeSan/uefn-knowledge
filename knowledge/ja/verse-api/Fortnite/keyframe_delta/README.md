# keyframe_delta

> 要約: 小道具の動きの1区間です。「今の場所から、どれだけ、何秒かけて動くか」を書きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 使い方
行き先の座標ではなく、前の位置からの差を書きます。レベルのどこに置いた小道具でも、同じ動きを使い回せます。

次の例は、上がる、少し待つ、下りる、を繰り返すエレベーターです。

（型チェック済み・v44.10）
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

待つ区間は、移動を書かずに`Time`だけを入れて作ります。

## 動きと注意点
### 移動を書く場所は2つある
`DeltaTransform`は`/Verse.org/SpatialMath`の型、`DeltaLocation`・`DeltaRotation`・`DeltaScale`は古い`/UnrealEngine.com/Temporary/SpatialMath`の型です。新しく書くなら`DeltaTransform`だけで足ります。

両方に値を入れると、合わせて使われます。移動は足し算、大きさは掛け算、回転は`DeltaRotation`のあとに`DeltaTransform`です。片方が無視されるわけではないので、二重に動いたときはここを確かめます。

### 向きはワールドが基準
移動の向きは、小道具の向きではなくワールドの軸で決まります。斜めに置いた扉を扉の横方向へ動かしたいなら、小道具の回転で移動の向きを変えてから渡します。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DeltaTransform` | `transform` | 移動・回転・大きさの差（`/Verse.org`の型） |
| `Time` | `float` | かける秒数 |
| `Interpolation` | `cubic_bezier_parameters` | 速さの付け方。省略すると一定の速さ |
| `DeltaLocation` | `vector3` | 移動の差（古い型、cm） |
| `DeltaRotation` | `rotation` | 回転の差（古い型） |
| `DeltaScale` | `vector3` | 大きさの倍率（古い型） |

## 関連
- [animation_controller](../animation_controller/README.md)
- [InterpolationTypes](../InterpolationTypes/README.md)
- [cubic_bezier_parameters](../cubic_bezier_parameters/README.md)
