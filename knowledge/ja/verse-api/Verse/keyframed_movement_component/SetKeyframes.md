# keyframed_movement_component.SetKeyframes

> 要約: 相対キーフレーム（移動量・時間・イージング）と再生モードを設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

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
