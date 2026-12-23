# entity.AddEntities

> 要約: 子 entity を足す。既に別の親を持つ entity を渡すと、その親から外して付け替える。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Adds the provided entities as children of this entity.
# * If child entity already has a parent, removes the entity from its current parent and adds it to the new one.
# * Added child entities will move through their lifetime methods until they match the state of the new parent.
AddEntities<native><final><public>(NewChildEntities:[]entity):void
```

## 性質（宣言から）
- `<final>`: 派生で上書きできない
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `3 つ AddEntities した後の GetEntities().Length` → `3`
- 片側だけ確認（v44.00 実機）: `P1 の子を P2.AddEntities で付け替え` → `P1=0 P2=1 parentIsP2=true`
- 片側だけ確認（v44.00 実機）: `同じ entity を 2 回入れた配列で AddEntities` → `1`
- 片側だけ確認（v44.00 実機）: `自分自身を AddEntities` → `children=0 parentIsSim=true`
- 片側だけ確認（v44.00 実機）: `子 K に親 P を AddEntities（循環）` → `P.parentIsK=false K.parentIsP=true`
- 片側だけ確認（v44.00 実機）: `3 つを AddEntities した後、各子の GetParent[] と GetEntities を使わない再帰の子孫数で確かめる` → `A=t B=t C=t descAll=4` — 2方向目: GetEntities().Length が 3
- 片側だけ確認（v44.00 実機）: `P1 の子 K を P2.AddEntities で付け替え、再帰の子孫数と K の GetParent[] で確かめる（GetEntities().Length は使わない）` → `descP1=1 descP2=2 parentIsP2=t` — 2方向目: P1=0 P2=1 parentIsP2=true
- 片側だけ確認（v44.00 実機）: `自分自身を AddEntities する前後で、シミュレーション entity の子の数が変わるかを見る` → `simChildren before=22 after=22 descP=1 parentIsSim=t` — 2方向目: children=0 parentIsSim=true
- 確認済み（v44.00 実機、2 方向: GetEntities の数と、子の GetParent・子孫の再帰の数）

## 例
```verse
using { /Verse.org/SceneGraph }

# 子を足す（配列で渡す）
Attach(Parent:entity, Child:entity):void =
    Parent.AddEntities(array{Child})
```
