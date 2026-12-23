# collision_element

> 要約: 1 つの体積と 1 つの collision_profile を持つ体積の基底（CollisionProfile を変えられる）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Base class for collision_volumes that consist of a single volume with a single collision_profile and collision_material for the whole volume. This covers most volume types used in queries and physics, except compound types like a mesh. A query will always return an element rather than a general volume. For example when colliding with a mesh, the element will be a collision_triangle, which is a collision_element and has a single material, rather than a collision_triangle_mesh, which is not an element and has a material palette.
collision_element<native><public> := class<abstract>(collision_volume):
    # The collision_profile for this volume.
    var CollisionProfile<public>:collision_profile = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CollisionProfile` | `var CollisionProfile<public>:collision_profile = external {}` | The collision_profile for this volume. |

## 実機での挙動
- 確認済み（v44.10 実機）: 作って置いただけでは人は乗れず、壁にもならない。`FindOverlapHits` / `FindSweepHits` に渡す形として使う。当たりの結果で得た `TargetVolume` を書き換えても元の mesh は変わらない（→ MeshCollision）
- 片側だけ確認（v44.00 実機）: `cube の中心で、CollisionProfile を IgnoreAll / OverlapAll にした球の FindOverlapHits` → `ignoreAll hits=1 overlapAll hits=1`
- 片側だけ確認（v44.00 実機）: `別の形・別のプロファイル: 球ではなく collision_box、DynamicIgnoreAll / StationaryBlockAll / StationaryOverlapAll で cube の中心の FindOverlapHits。離れた位置を対照に置く` → `box at cube center: DynamicIgnoreAll=1 StationaryBlockAll=1 StationaryOverlapAll=1 | control, box 500 above: IgnoreAll=0 OverlapAll=0`
- 片側だけ確認（v44.00 実機）: `別のクエリ: FindSweepHits でも IgnoreAll の球が当たるか。Queryable := false の球と比べる（FindOverlapHits も）` → `sweep through cube: IgnoreAll=1 BlockAll=1 IgnoreAll+Queryable=false=1 | overlap at center: IgnoreAll=1 Queryable=false=1`

## 仕様
- digest の説明どおりなら `Ignore` の組はクエリで検出されないはずだが、UEFN 実機の記録では、`CollisionProfile` を `IgnoreAll` にした球・箱でも `FindOverlapHits` と `FindSweepHits` が 1 件返った（`OverlapAll` と同じ。`Queryable := false` でも 1 件）。クエリでは `IgnoreAll` で除外されていない。

## 注意点
- FindOverlapHits では、球の CollisionProfile を IgnoreAll にしても重なりは返る（OverlapAll と同じ 1 件）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 当たった体積が球なら半径を返す
RadiusOf(Hit:overlap_hit):float =
    if (S := collision_sphere[Hit.TargetVolume]) then S.Radius else -1.0
```
