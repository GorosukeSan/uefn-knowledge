# component.RemoveFromEntity

> 要約: component を entity から外す（シーンからも外れる）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Removes the component from the entity.
# * Removed components are removed from the scene and can only be added back to the same entity.
# * Flows through `OnEndSimulation`-> `OnRemovingFromScene`.
RemoveFromEntity<native><final><public>():void
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シミュレーション中の component を RemoveFromEntity` → `log=Added,Begin,Simulate,End,Removing inScene=false stillGet=false`
- 片側だけ確認（v44.00 実機）: `probe_component と probe_component2 の 2 つが付いた entity で片方だけ RemoveFromEntity し、もう片方と GetComponents の数、再 AddComponents を見る` → `count before=3 after=2 otherInScene=t readded=3 log=Added,Begin,Simulate,End,Removing,Added,Begin,Simulate` — 2方向目: シミュレーション中の component を外すと End,Removing・IsInScene=false
- 確認済み（v44.00 実機、2 方向: ライフサイクルの記録（End・Removing）と、GetComponents の数・残した component の IsInScene）

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

c := class<final_super>(component):
    Retire():void =
        RemoveFromEntity()
```
