# keyframed_movement_component.IsPlaying

> 要約: 再生中なら成功（一時停止中も含むかを確認）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Is the animation currently playing?
IsPlaying<native><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 秒の移動: Play 前 → 0.2 秒後 → Pause 中 → Play で再開して終わった後` → `beforePlay=false playing=true paused=false afterFinish=false`
