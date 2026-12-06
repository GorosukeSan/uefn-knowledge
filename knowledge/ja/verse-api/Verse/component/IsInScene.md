# component.IsInScene

> 要約: component がシーンに入っていれば成功。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is currently in the scene.
# * After `OnAddedToScene` is called this call succeeds.
# * After `OnRemovingFromScene` is called this call fails.
IsInScene<native><final><public>()<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `作っただけの component の IsInScene[]` → `false`
- 片側だけ確認（v44.00 実機）: `entity{} に付けた component が、シーンに入れる前 → 入れた後 → RemoveFromParent 後でどう変わるか` → `detached=f attached=t removed=f` — 2方向目: 作っただけの component は false
