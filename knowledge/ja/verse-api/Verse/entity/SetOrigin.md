# entity.SetOrigin

> 要約: 親の代わりに位置の基準にする origin を設定する。Local transform はその origin 基準になる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set its origin. This method fails if it recognized dependency recursion.
(InEntity:entity).SetOrigin<native><public>(NewOrigin:origin)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.SetOrigin(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `origin を T (300,2000,0) にして Local (0,0,10)` → `global=(L=300.000000,U=2000.000000,F=10.000000) hasOrigin=true`
- 片側だけ確認（v44.00 実機）: `origin の T を後から動かす（追従するか）` → `global=(L=50.000000,U=2000.000000,F=10.000000)`
- 確認済み（v44.00 実機、GetOrigin の読みと、基準を動かしたときに Global が追従すること）: `SetOrigin(entity_origin) で別の entity を基準にし、基準を動かしたときの Global の追従と、GetOrigin・ResetOrigin の後を比べる` → `origin=1 global=(L=100.000000,U=1000.000000,F=50.000000) afterMove=(L=300.000000,U=1000.000000,F=50.000000) local=(L=0.000000,U=0.000000,F=50.000000) reset origin=0 global=(L=300.000000,U=1000.000000,F=50.000000) afterMove2=(L=300.000000,U=1000.000000,F=50.000000)`

## 仕様
- 設定後は origin を動かすと追従する（UEFN 実機の記録）。origin 側の `GetTransform()`（entity なら Global）が基準になる。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# F を E の位置基準で動かす
Attach(F:entity, E:entity):void =
    F.SetOrigin(E)
    F.SetLocalTransform(transform{Translation := vector3{Forward := 0.0, Left := 0.0, Up := 50.0}})
```
