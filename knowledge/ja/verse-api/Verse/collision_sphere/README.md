# collision_sphere

> 要約: 球の体積（Radius）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A collision sphere.
collision_sphere<native><public> := class(collision_element):
    # The radius of the sphere
    var Radius<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the sphere |

## 実機での挙動
- 確認済み（v44.10 実機）: 作って置いただけでは人は乗れず、壁にもならない。`FindOverlapHits` / `FindSweepHits` に渡す形として使う。当たりの結果で得た `TargetVolume` を書き換えても元の mesh は変わらない（→ MeshCollision）
- 片側だけ確認（v44.00 実機）: `collision_sphere{} の既定 Radius と、cube の 1000 上で半径 1000 / 10 の球の重なり` → `defaultRadius=50.000000 r1000=hits=11 hitOther=true withSourceComponent=0 r10=hits=0 hitOther=false withSourceComponent=0`

## 仕様
- UEFN 実機の記録: cube の 1000 上に置いた球は、半径 1000 で 11 件、半径 10 では 0 件（`FindOverlapHits` に渡したとき）。半径を変えると重なりの有無が変わる。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 半径 30cm の球で、E の位置の重なりを数える
Overlaps(E:entity):int =
    var N:int = 0
    for (Hit : E.FindOverlapHits(E.GetGlobalTransform(), collision_sphere{Radius := 30.0})):
        set N += 1
    N
```
