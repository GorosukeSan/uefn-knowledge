# entity.GetOrigin

> 要約: SetOrigin で設定した origin を返す。設定していなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the origin of the entity in any, in the case the entity does not have a transform_component the method will fail
(InEntity:entity).GetOrigin<native><public>()<transacts><decides>:origin
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetOrigin(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetOrigin していない entity の GetOrigin[]` → `fail`
- 確認済み（v44.00 実機、GetOrigin の読みと、基準を動かしたときに Global が追従すること）: `SetOrigin(entity_origin) で別の entity を基準にし、基準を動かしたときの Global の追従と、GetOrigin・ResetOrigin の後を比べる` → `origin=1 global=(L=100.000000,U=1000.000000,F=50.000000) afterMove=(L=300.000000,U=1000.000000,F=50.000000) local=(L=0.000000,U=0.000000,F=50.000000) reset origin=0 global=(L=300.000000,U=1000.000000,F=50.000000) afterMove2=(L=300.000000,U=1000.000000,F=50.000000)`

## 仕様
- `ResetOrigin` の後は失敗する（UEFN 実機の記録の `hasOrigin=false`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# origin が entity なら、その entity を返す
OriginEntity(E:entity)<transacts><decides>:entity =
    entity[E.GetOrigin[]]
```
