# collision_box

> 要約: 軸に沿った箱の体積（Extents は中心からの半分の大きさ）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# An axis-aligned collision box.
collision_box<native><public> := class(collision_element):
    var Extents<public>:(/Verse.org/SpatialMath:)vector3
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Extents` | `var Extents<public>:(/Verse.org/SpatialMath:)vector3` |  |

## 実機での挙動
- 確認済み（v44.10 実機）: 作って置いただけでは人は乗れず、壁にもならない。`FindOverlapHits` / `FindSweepHits` に渡す形として使う。当たりの結果で得た `TargetVolume` を書き換えても元の mesh は変わらない（→ MeshCollision）
- 片側だけ確認（v44.00 実機）: `B（中心 F+50、幅 100）の端から F+150 に Extents.Forward 60 / 40 の箱（半分の大きさか全体か）` → `e60=hits=8 hitOther=true withSourceComponent=0 e40=hits=3 hitOther=false withSourceComponent=0`

## 仕様
- フィールドは `Extents`（`vector3`）だけ。「箱の半分の大きさ」で、全体の大きさは Extents の 2 倍（UEFN 実機の記録: Extents.Forward 60 の箱は 8 件、40 の箱は 3 件を返した = 半分の長さで効く）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Count(E:entity):int =
    var N:int = 0
    Box := collision_box{Extents := vector3{Forward := 100.0, Left := 100.0, Up := 100.0}}
    for (Hit : E.FindOverlapHits(transform{}, Box)):
        set N += 1
    N
```
