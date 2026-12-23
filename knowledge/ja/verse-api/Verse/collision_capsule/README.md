# collision_capsule

> 要約: Up 軸に沿ったカプセルの体積（Radius と Length）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A collision capsule aligned along the Z axis.
collision_capsule<native><public> := class(collision_element):
    # The radius of the capsule
    var Radius<public>:float = external {}

    # The length of the capsule's cylindrical section (distance between the two end cap centers)
    var Length<public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Radius` | `var Radius<public>:float = external {}` | The radius of the capsule |
| `Length` | `var Length<public>:float = external {}` | The length of the capsule's cylindrical section (distance between the two end cap centers) |

## 実機での挙動
- 確認済み（v44.10 実機）: 作って置いただけでは人は乗れず、壁にもならない。`FindOverlapHits` / `FindSweepHits` に渡す形として使う。当たりの結果で得た `TargetVolume` を書き換えても元の mesh は変わらない（→ MeshCollision）
- 片側だけ確認（v44.00 実機）: `collision_capsule{} の既定値と、B の 200 上に Length 400 / 100 のカプセル` → `default=(R=50.000000,L=100.000000) tall=hits=15 hitOther=true withSourceComponent=0 short=hits=0 hitOther=false withSourceComponent=0`

## 仕様
- フィールドは `Radius`（既定 50.0）と `Length`（既定 100.0）。UEFN 実機の記録: `default=(R=50.000000,L=100.000000)`。
- UEFN 実機の記録: B の 200 上に置いた Length 400 のカプセルは 15 件、Length 100 は 0 件（円柱部分が長いほど届く）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

TotalHeight(C:collision_capsule):float =
    C.Length + 2.0 * C.Radius
```
