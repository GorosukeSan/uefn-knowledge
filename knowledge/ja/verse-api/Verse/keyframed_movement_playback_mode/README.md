# keyframed_movement_playback_mode

> 要約: アニメーションの再生方法を制御する抽象クラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Controls how the animation plays back.
keyframed_movement_playback_mode<native><public> := class<abstract><computes><epic_internal>:
```

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

ModeFor(Repeat:logic, Back:logic):keyframed_movement_playback_mode =
    if (Repeat?):
        if (Back?) then pingpong_keyframed_movement_playback_mode{} else loop_keyframed_movement_playback_mode{}
    else:
        oneshot_keyframed_movement_playback_mode{}
```
