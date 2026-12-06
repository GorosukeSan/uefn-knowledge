# entity.AddComponents

> 要約: component を entity に付ける。同じ型（同じ基底系列）の component は 1 つの entity に 1 つだけシーンに入る（2 つ目は付くがシーンには入らない）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Adds the provided components to the entity.
# * A component should only be added to the entity it was constructed with. Adding it to a different entity is not supported and should not be relied upon.
# * If a component is not allowed to be added to this entity it is skipped.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the added component has achieved the corresponding phase.
# * Components are added following these rules:
# 1. All components are added to the entity child list.
# 2. All components have `OnAddedToScene` called (if this entity is in the scene).
# 3. All components have `OnBeginSimulation` called (if this entity is simulating).
AddComponents<native><final><public>(Components:[]component):void
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シミュレーション中の entity に AddComponents → 1 フレーム後のライフサイクル` → `log=Added,Begin,Simulate inScene=true simulating=true`
- 片側だけ確認（v44.00 実機）: `AddComponents の直後（同じフレーム）のライフサイクル` → `log=Added,Begin,Simulate`
- 片側だけ確認（v44.00 実機）: `同じ型の component を 2 回 AddComponents` → `count=2 p1InScene=true p2InScene=false get=P1`
- 片側だけ確認（v44.00 実機）: `シーンに入っていない entity に AddComponents` → `log= inScene=false`
- 片側だけ確認（v44.00 実機）: `Entity := X で作った component を Y.AddComponents` → `onY=true onX=false Entity=X:false`
- 片側だけ確認（v44.00 実機）: `シーンに入っていない entity に先に AddComponents し、後でシミュレーション entity へ AddEntities したときのライフサイクルを見る` → `log=Added,Begin,Simulate inScene=t simulating=t` — 2方向目: シミュレーション中の entity に AddComponents → Added,Begin,Simulate
- 片側だけ確認（v44.00 実機）: `同じ型の 2 つを 1 回の AddComponents(array{P1, P2}) で渡し、GetComponents・FindDescendantComponents・IsInScene で見る` → `count=2 find=1 p1InScene=t p2InScene=f get=P1` — 2方向目: 2 回に分けた AddComponents で count=2 p1InScene=true p2InScene=false get=P1
