# keyframed_movement_component.HasValidAnimation

> 要約: 再生できるキーフレームが設定されていれば成功。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Is there a valid set of playable keyframes?
HasValidAnimation<native><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `設定前 → 1 個設定 → 空の配列で設定し直す` → `noKeyframes=invalid afterSet=valid afterEmptySet=valid`
