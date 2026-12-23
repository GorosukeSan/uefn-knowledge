# oneshot_keyframed_movement_playback_mode

> 要約: 1 回再生して止まる再生モード。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Play once and stop.
oneshot_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up+100 / 0.2 秒を oneshot で再生して 0.5 秒後` → `after0.5s up=100.000000 playing=false`

## 仕様
- UEFN 実機の記録: Up+100 を 0.5 秒、linear、`OneShot` → `midUp=53.430854 playingMid=true endUp=100.000000 playingEnd=false`（0.25 秒後と 0.85 秒後）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

OnDone():void = {}

PlayOnce(Mover:keyframed_movement_component, Deltas:[]keyframed_movement_delta):void =
    Mover.FinishedEvent.Subscribe(OnDone)
    Mover.SetKeyframes(Deltas, oneshot_keyframed_movement_playback_mode{})
    Mover.Play()
```
