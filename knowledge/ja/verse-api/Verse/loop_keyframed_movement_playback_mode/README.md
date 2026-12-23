# loop_keyframed_movement_playback_mode

> 要約: 最後まで行ったら最初から繰り返す再生モード。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Play once and repeat indefinitely.
loop_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up+100 / 0.4 秒を loop で再生して 0.6 秒後（相対移動が積み重なるか戻るか）` → `after0.6s up=50.271937 playing=true`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 同じ区間を 2 つ並べて繰り返す
Spin(Mover:keyframed_movement_component, Step:keyframed_movement_delta):void =
    Mover.SetKeyframes(array{Step, Step}, loop_keyframed_movement_playback_mode{})
    Mover.Play()
```
