# pingpong_keyframed_movement_playback_mode

> 要約: 最後まで行ったら逆向きに戻るのを繰り返す再生モード。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Play continuously reversing direction at each end.
pingpong_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up+100 / 0.4 秒を pingpong で再生して 0.9 秒後（2 往復目の行き）` → `after0.9s up=25.399723`

## 仕様
- UEFN 実機の記録: Up+100 を 0.3 秒（linear）の `PingPong` にして 0.45 秒後 → `pingpong@0.45s up=44.178037 playing=true`（帰りの途中。止まらない）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 100cm 上へ行って戻る往復を続ける
Shuttle(Mover:keyframed_movement_component):void =
    Mover.SetKeyframes(
        array{keyframed_movement_delta{Transform := transform{Translation := vector3{Up := 100.0}}, Duration := 1.0}},
        pingpong_keyframed_movement_playback_mode{})
    Mover.Play()
```
