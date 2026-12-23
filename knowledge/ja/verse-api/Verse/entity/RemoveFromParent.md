# entity.RemoveFromParent

> 要約: 親から外してシーンから取り除く（破棄ではない。AddEntities で入れ直せる）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Removes this entity from its parent. This is used to remove entities from the scene.
# * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`.
# * Entity can be added back later by using `NewParent.AddEntities`.
RemoveFromParent<native><final><public>():void
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `子を RemoveFromParent した後` → `children=0 hasParent=false sim=false`
- 片側だけ確認（v44.00 実機）: `外した子を AddEntities で入れ直す` → `children=1 sim=true`
- 片側だけ確認（v44.00 実機）: `孫を持つ子を RemoveFromParent（孫の状態）` → `grandchildParentIsK=true grandchildSim=false`
- 片側だけ確認（v44.00 実機）: `親のない entity で RemoveFromParent` → `no error`
- 片側だけ確認（v44.00 実機）: `子に probe_component を付けて RemoveFromParent し、component のライフサイクルとシミュレーション entity 以下の数で確かめる` → `simDesc before=33 after=32 log=Added,Begin,Simulate,End,Removing inScene=f` — 2方向目: children=0 hasParent=false sim=false
- 片側だけ確認（v44.00 実機）: `外した子（component 付き）を AddEntities で入れ直し、component のライフサイクルと IsInScene を見る` → `log=Added,Begin,Simulate,End,Removing,Added,Begin,Simulate inScene=t simulating=t descP=2` — 2方向目: children=1 sim=true
- 確認済み（v44.00 実機、2 方向: 子の数・GetParent と、component のライフサイクル・シミュレーション entity 以下の数）

## 仕様
- 親が無い entity（根・シーン外）での呼び出しはエラーにならない（UEFN 実機の記録と合う）。
- 外される entity は、シミュレーション中なら `EndSimulation` を経て `OnRemovingFromScene` まで進む。component の呼び出しは End → Removing（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }

# 親から外す（シーンからも消える）
Detach(E:entity):void =
    E.RemoveFromParent()
```
