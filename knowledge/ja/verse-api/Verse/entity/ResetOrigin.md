# entity.ResetOrigin

> 要約: SetOrigin を取り消し、親基準に戻す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Resets the origin of this entity, which will now default to its parent
(InEntity:entity).ResetOrigin<native><public>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.ResetOrigin(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ResetOrigin の後の origin・Global・Local` → `hasOrigin=false global=(L=300.000000,U=2000.000000,F=10.000000) local=(L=300.000000,U=2000.000000,F=10.000000)`
- 確認済み（v44.00 実機、GetOrigin の失敗と、基準を動かしても Global が追従しなくなること）: `SetOrigin(entity_origin) で別の entity を基準にし、基準を動かしたときの Global の追従と、GetOrigin・ResetOrigin の後を比べる` → `origin=1 global=(L=100.000000,U=1000.000000,F=50.000000) afterMove=(L=300.000000,U=1000.000000,F=50.000000) local=(L=0.000000,U=0.000000,F=50.000000) reset origin=0 global=(L=300.000000,U=1000.000000,F=50.000000) afterMove2=(L=300.000000,U=1000.000000,F=50.000000)`

## 仕様
- リセット後の基準は親（digest）。UEFN 実機の記録を並べると、origin を `(300, 2000, 0)` にして Local `(0, 0, 10)` だった entity が、ResetOrigin の後は Global `(300, 2000, 10)` のまま Local が `(300, 2000, 10)` に換算された。位置は動かず、基準だけが origin から親に替わる。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# origin を外して親基準に戻す
Release(F:entity):void =
    F.ResetOrigin()
```
