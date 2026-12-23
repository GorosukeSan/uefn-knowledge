# entity.SetLocalTransform

> 要約: 親（または origin）基準の transform を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Sets the local transform of this entity, in the case the entity does not have a transform_component it will create one and set its local transform
(InEntity:entity).SetLocalTransform<native><public>(NewLocalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.SetLocalTransform(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `子の Local を (0,0,50) にしてから親を (10,2000,0) へ動かす` → `global=(L=10.000000,U=2000.000000,F=50.000000)`
- 片側だけ確認（v44.00 実機）: `子を SetGlobalTransform で置いてから親を動かし、子の Local が変わらず Global が追従するかを見る` → `local=(L=50.000000,U=0.000000,F=30.000000) global=(L=60.000000,U=2000.000000,F=30.000000)` — 2方向目: Local (0,0,50) のあと親を動かすと Global が追従
- 確認済み（v44.00 実機、2 方向: Local を書いて親を動かした後の Global と、Global で置いて親を動かした後の Local）

## 仕様
- Local の基準は、`SetOrigin` した origin があればその origin、無ければ親（digest）。基準が動くと Global は追従し、Local は変わらない（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 親から見て上に 100cm
Lift(E:entity):void =
    E.SetLocalTransform(transform{Translation := vector3{Forward := 0.0, Left := 0.0, Up := 100.0}})
```
