# keyframed_movement_delta

> 要約: keyframed movement の 1 区間（相対 transform・Duration 秒・Easing）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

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
| `Transform` `@editable` | `Transform<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | Represents a change in the transform relative to the previous keyframe or initial animation position. Translation and Scale are interpreted additively. |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` | Duration of this keyframe in seconds. |
| `Easing` `@editable` | `(/Verse.org/SceneGraph/KeyframedMovement/keyframed_movement_delta:)Easing<native><public>:easing_function = external {}` | Easing function to use for playback. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `keyframed_movement_delta{} の既定値` → `translation=(L=0.000000,U=0.000000,F=0.000000) scale=(L=0.000000,U=0.000000,F=0.000000) duration=0.000000 easeAt0.25=0.250000`
- 片側だけ確認（v44.00 実機）: `別の作り方: Duration だけ指定、Transform := transform{} を明示、Translation だけ入れた transform の 3 通りで Scale を読む。既定の Transform と transform{} の = 比較も` → `only Duration: scale=(L=0.000000,U=0.000000,F=0.000000) | Transform := transform: scale=(L=1.000000,U=1.000000,F=1.000000) | Transform with only Translation: scale=(L=1.000000,U=1.000000,F=1.000000) translation=(L=0.000000,U=5.000000,F=0.000000) | default transform equals transform: false`
- 片側だけ確認（v44.00 実機）: `挙動で見る: 既定の Transform の delta と transform{} を明示した delta を cube に再生し、0.5 秒後の Scale を比べる（既定の 0 が効くか）` → `after play: default-Transform delta scale=(L=1.000000,U=1.000000,F=1.000000) | explicit transform delta scale=(L=2.000000,U=2.000000,F=2.000000)`

## 注意点
- 既定の Scale は 1 ではなく (0, 0, 0)。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

MakeStep(UpCm:float, Seconds:float):keyframed_movement_delta =
    keyframed_movement_delta:
        Transform := transform{Translation := vector3{Up := UpCm}}
        Duration := Seconds
        Easing := ease_out_cubic_bezier_easing_function{}
```
