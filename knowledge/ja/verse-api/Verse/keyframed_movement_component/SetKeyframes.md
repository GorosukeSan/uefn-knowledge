# keyframed_movement_component.SetKeyframes

> 要約: 相対キーフレーム（移動量・時間・イージング）と再生モードを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
SetKeyframes<native><public>(RelativeKeyframes:[]keyframed_movement_delta, PlaybackMode:keyframed_movement_playback_mode):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetKeyframes の前後で HasValidAnimation・Duration・IsPlaying` → `beforeSet=invalid afterSet=valid duration=0.500000 playing=false`
- 片側だけ確認（v44.00 実機）: `pingpong で Up+100 / 0.3 秒 → 0.45 秒後の位置` → `pingpong@0.45s up=44.178037 playing=true`

## 仕様
- `PlaybackMode` が `OneShot` なら `Duration`（`?float`）に区間の合計が入り、`Loop` / `PingPong` なら空になる（UEFN 実機の記録: `duration=0.500000`）。
- `PingPong` の往復の長さは `SingleDirectionAnimationDuration` の 2 倍（`fmod(t, 2D)`）、`Loop` は 1 倍。UEFN 実機の記録: Up+100 を 0.3 秒の `PingPong` にして 0.45 秒後は帰りの途中の `up=44.178037`。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 上がって下がる往復。呼んだ時点の位置が基準
Bob(Mover:keyframed_movement_component):void =
    Mover.SetKeyframes(
        array{
            keyframed_movement_delta{Transform := transform{Translation := vector3{Up := 50.0}, Scale := vector3{}}, Duration := 0.5, Easing := ease_in_out_cubic_bezier_easing_function{}},
            keyframed_movement_delta{Transform := transform{Translation := vector3{Up := -50.0}, Scale := vector3{}}, Duration := 0.5, Easing := ease_in_out_cubic_bezier_easing_function{}}},
        pingpong_keyframed_movement_playback_mode{})
    Mover.Play()
```
