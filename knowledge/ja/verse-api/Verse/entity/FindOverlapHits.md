# entity.FindOverlapHits

> 要約: その entity（の体積）と重なっている物を返す。transform を渡すとそこに置いた場合、体積も渡すとその体積で調べる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# /Verse.org/SceneGraph
# Find all objects in the scene that currently overlap this entity.
(Entity:entity).FindOverlapHits<public>()<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap this entity if it were placed at GlobalTransform.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(overlap_hit) = external {}

# Find all objects in the scene that would overlap Volume if they were placed at GlobalTransform.
# NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindOverlapHits<public>(GlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(overlap_hit) = external {}
```

## 引数・戻り値
| 形 | 引数 | 何を重ねるか |
|---|---|---|
| ① `()` | なし | entity のメッシュを今の位置で |
| ② `(GlobalTransform)` | 置いたと仮定するワールド transform | entity のメッシュをその位置で（実際には動かさない） |
| ③ `(GlobalTransform, Volume)` | 位置と `collision_volume`（`collision_sphere` / `collision_box` / `collision_capsule` / `collision_point` など） | 渡した体積だけ |
- 戻り値: `generator(overlap_hit)`。`for` で回す。重なりの組ごとに 1 件。

## 失敗・効果
- `<transacts>`。失敗はしない（0 件なら空）。

## 実機での挙動
（v43.12）
| ケース | 形 | 結果 |
|---|---|---|
| 重なり | ① 重なった cube A・B で `A.FindOverlapHits()` | 1 件（B）。A 自身は返らない。`SourceComponent` = A のメッシュ、Source / Target の handle は A / B を指す |
| 重なる位置 | ② `A.FindOverlapHits(Transform)`（B と重なる位置） | 1 件（B）。Source = A のメッシュ、A 自身は返らない |
| — | ③ `A.FindOverlapHits(Transform, collision_sphere{Radius := 30.0})`（A と B の重なる位置） | 2 件（B と **A 自身**）。`SourceComponent` は false、`SourceMeshHandle.GetComponent[]` は失敗、`SourceMeshHandle.GetEntity[]` は **simulation entity**。B から呼んでも simulation entity から呼んでも同じ |
| 子だけ重なる | ② メッシュ付きの親 P を、子だけが重なる位置へ（親のメッシュは相手に重ならない） | 0 件。子 entity のメッシュは使われない |
- 片側だけ確認（v44.00 実機）: `50 だけずらして重ねた cube A, B で A.FindOverlapHits()` → `hits=4 hitOther=true withSourceComponent=4`
- 片側だけ確認（v44.00 実機）: `A を遠く（Up+5000）に置いた場合で FindOverlapHits(transform)` → `hits=0 hitOther=false withSourceComponent=0`
- 片側だけ確認（v44.00 実機）: `B の中心に半径 10 の collision_sphere を置いて FindOverlapHits(transform, volume)` → `hits=9 hitOther=true withSourceComponent=0`
- 片側だけ確認（v44.00 実機）: `キャラ entity 自身の FindOverlapHits()（体積なし。Source 側の handle）` → `charEntity.FindOverlapHits() n=0 `
- 片側だけ確認（v44.00 実機）: `player（agent）entity の FindOverlapHits() / FindSweepHits(下へ 300)` → `playerEntity overlap=0 sweepDown=0`
- 確認済み（v44.00 実機、中心の距離から決まる重なりの有無と、4 つの距離で一致）: `mesh（cube 100cm）2 つの FindOverlapHits を、中心の距離から決まる重なりの有無と比べる` → `d50.000000:1 d90.000000:1 d110.000000:0 d300.000000:0 `

## 注意点
- ③ は「場を決めるだけ」なので、自分を除外したいなら結果から自分（`GetEntity[]` / `TargetComponent.Entity`）を外す。
- ② は entity 自身のメッシュだけを使い、子 entity のメッシュは使わなかった（v43.12 実機）。① も同じと思われる（① では未検証）。`overlap_hit` のコメントの「compound inputs (like an entity hierarchy)」とは合わない。複数のメッシュで判定したいなら、メッシュのある entity ごとに呼ぶ。
- 床も重なりとして返る。移動先判定には Sweep の方が向く。
- 対象になるのは Scene Graph の entity と creative_prop。レベルに置いた StaticMesh アクタは返らない（`UEFN\Knowhow\Knowledge\02_SceneGraphDesign\SceneGraphApiConstraints.md`）。

## 例
```verse
# 自分のメッシュと重なっている相手の entity を集める
GetOverlappingEntities(Source:entity)<transacts>:[]entity =
    for (Hit : Source.FindOverlapHits(), Other := Hit.TargetMeshHandle.GetEntity[]):
        Other
```
