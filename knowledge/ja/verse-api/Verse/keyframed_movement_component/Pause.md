# keyframed_movement_component.Pause

> 要約: 再生を一時停止する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused.
Pause<native><public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 秒の移動を 0.3 秒で Pause → さらに 0.3 秒後` → `pausedAt=30.054690 after0.3s=30.054690 isPaused=true isPlaying=false`
