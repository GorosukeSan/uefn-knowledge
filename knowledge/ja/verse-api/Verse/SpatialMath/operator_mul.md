# SpatialMath.operator'*'

> 要約: 長さを変える、方向を回す、回転を重ねる、の3つを同じ`*`で書きます。左に書いた方から順に適用されます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 何を掛けるか
| 書き方 | 結果 | よく使う場面 |
| --- | --- | --- |
| `V * 2.0`、`2.0 * V` | 長さを変えた`vector3` | 方向 × 距離 |
| `V * Rotation` | 回した`vector3` | 「相手から見た前」をワールドの方向にする |
| `A * B`（回転どうし） | Aの後にBを当てる回転 | 今の向きに、さらに回転を足す |
| `V * Transform` | 大きさ → 回転 → 移動を当てた`vector3` | 相手から見た位置をワールドの位置にする |
| `V * W` | 成分ごとの積 | 軸ごとに倍率を変える |

`vector3`は必ず左に書きます。`Rotation * V`という形はなく、コンパイルエラーになります。

## 回転の順番
`A * B`は「Aで回してから、Bで回す」です。行列の計算では右側から順に適用する物が多いので、ほかのエンジンから移すときは順番に気をつけてください。

今の向きに回転を足すときは、どちらに書くかで回る軸が変わります。

| 書き方 | 回る軸 |
| --- | --- |
| `Turn * Current` | その物自身の軸 |
| `Current * Turn` | ワールドの軸（`GetLocalTransform`の値なら親の軸） |

まっすぐ立っている物を左右に回すだけなら、どちらでも同じです。傾いている物では違いが出ます。

## 使い方
斜めに傾いたコインを、自分の軸のまわりで回し続けるcomponentです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

tilted_coin_component<public> := class<final_super>(component):

    # 1秒に回る角度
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

`Current.Rotation * Step`に書き換えると、コイン自身の軸ではなく真上を向いた軸で回るので、傾いたコインがふらつくような動きになります。レベルで試すときは、コインを少し傾けて置いてから見比べてください。

## 動きと注意点
- 掛ける数は`float`です。`V * 2`とは書けません。
- `transform`どうしの`*`は、v44.10のdigestにはありません。`(V * Inner) * Outer`と順に当てます。
- 逆の順番で打ち消すときは、`(A * B).Invert()`が`B.Invert() * A.Invert()`と同じになります。

## 宣言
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

## 関連
- [rotation](../rotation/README.md)
- [transform](../transform/README.md)
