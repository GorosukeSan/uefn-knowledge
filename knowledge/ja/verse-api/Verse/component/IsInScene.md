# component.IsInScene

> 要約: component がシーンに入っていれば成功。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is currently in the scene.
# * After `OnAddedToScene` is called this call succeeds.
# * After `OnRemovingFromScene` is called this call fails.
IsInScene<native><final><public>()<decides><reads><predicts>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `作っただけの component の IsInScene[]` → `false`
- 片側だけ確認（v44.00 実機）: `entity{} に付けた component が、シーンに入れる前 → 入れた後 → RemoveFromParent 後でどう変わるか` → `detached=f attached=t removed=f` — 2方向目: 作っただけの component は false
- 確認済み（v44.00 実機、entity.IsInScene と、ライフサイクルの記録の両方と一致）: `コールバックの中と外で component.IsInScene・entity.IsInScene・IsSimulating を記録する（入れる前 → 入れた後 → 外した後）` → `before=00 in=11 after=00 log=added:110,sim:111,end:111,removing:110 ticks=4 endTicks=4`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    Alive()<reads>:logic =
        if (IsInScene[]) then true else false
```
