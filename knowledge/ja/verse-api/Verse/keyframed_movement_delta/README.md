# keyframed_movement_delta

> 要約: keyframed movement の 1 区間（相対 transform・Duration 秒・Easing）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Represents a change in pose and scale over a duration.
keyframed_movement_delta<native><public> := class<final><concrete>:
    @editable
    # Represents a change in the transform relative to the previous keyframe or initial animation position. Translation and Scale are interpreted additively.
    Transform<native><public>:(/Verse.org/SpatialMath:)transform = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    # Duration of this keyframe in seconds.
    Duration<native><public>:float = external {}

    @editable
    # Easing function to use for playback.
    (/Verse.org/SceneGraph/KeyframedMovement/keyframed_movement_delta:)Easing<native><public>:easing_function = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Transform` `@editable` | `Transform<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | 直前のキーフレーム、またはアニメーションの初期位置を基準にした transform の変化量。Translation と Scale は加算として扱う。 |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` | このキーフレームの長さ（秒）。 |
| `Easing` `@editable` | `(/Verse.org/SceneGraph/KeyframedMovement/keyframed_movement_delta:)Easing<native><public>:easing_function = external {}` | 再生に使うイージング関数。 |

## 使い方
`keyframed_movement_component`の`SetKeyframes`に渡す配列の、1 区間分です。行き先の座標ではなく、直前の区間の終わりからどれだけ動くかを書きます。上へ 1 m 動いて戻る動きなら、`Up := 100.0`と`Up := -100.0`の 2 つを並べます。

## 動きと注意点
`Transform`を書くときは、`Scale := vector3{}`も書いてください。`Scale`も足し算なので、省くと`transform`のデフォルト値の 1 が足されます。v44.00 で大きさ 1 の cube に再生すると、2 倍の大きさになりました。`Transform`ごと省いたときは、`Scale`の変化は 0 です。

`Duration`のデフォルト値は 0 秒です。動く時間は必ず入れてください。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

MakeStep(UpCm:float, Seconds:float):keyframed_movement_delta =
    keyframed_movement_delta:
        # 省くと 1 が足され、2 倍の大きさになる
        Transform := transform{Translation := vector3{Up := UpCm}, Scale := vector3{}}
        Duration := Seconds
        Easing := ease_out_cubic_bezier_easing_function{}
```
