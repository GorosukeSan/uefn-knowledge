# keyframed_movement_component.Stop

> 要約: 再生を止める。止めた位置にそのまま留まり（始点には戻らない）、IsPlaying / IsPaused はどちらも失敗になる。BlendOutTime を渡す版は未検証。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
Stop<public>():void = external {}

# Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
Stop<native><public>(BlendOutTime:float):void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 秒の移動を 0.3 秒で Stop() → 位置（戻るか・その場か）` → `afterStop=30.056195 after0.3s=30.056195 playing=false paused=false`

## 仕様
- `StopInternal` は、現在のローカル transform を `HaltAt` コマンドに積み、再生中か一時停止中なら `SetContextualTransform(HaltTransform)`（つまり今の姿勢のまま）、`SetPlaying(false)`、`CurrentAnimationTimestamp = 0`。digest の説明「reset transform to the initial state」と違い、姿勢は始点へ戻らない（UEFN 実機の記録と一致）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 0.5 秒かけてゆっくり止める
SlowStop(Mover:keyframed_movement_component):void =
    Mover.Stop(0.5)
```
