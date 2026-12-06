# component.IsSimulating

> 要約: component がシミュレーション中（OnBeginSimulation 後、OnEndSimulation 前）なら成功。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is currently simulating.
# * After `OnBeginSimulation` is called this call succeeds.
# * After `OnEndSimulation` is called this call fails.
IsSimulating<native><final><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddComponents 直後の IsSimulating[]` → `true`
