# entity.FindSweepHits

> 要約: entity（またはその場に置いた体積）を `Displacement` だけ動かしたら当たるものを `sweep_hit` で列挙する。entity の形は「最初のブロック 1 件＋それより手前の Overlap」で止まり、体積を渡す形は道のりの全部を返す。体積を渡す形では Source 側の handle が simulation entity を指す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# /Verse.org/SceneGraph
# Find objects in the scene that would intersect this entity if it were swept from its location along the Displacement vector.
# Returns the first object interacting as collision_interaction.Block, and all objects interacting as collision_interaction.Overlap
# encountered before the first block. Hits are sorted by hit distance, so the blocking hit will be last.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3)<transacts>:generator(sweep_hit) = external {}

# 同上（GlobalTransform から動かす）
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:generator(sweep_hit) = external {}

# Find all objects in the scene that would intersect Volume if they were swept from GlobalTransform along the Displacement vector
# Hits are sorted by hit distance. NOTE: This entity defines the context(scene) for the query but does not otherwise take part in the sweep.
(Entity:entity).FindSweepHits<public>(Displacement:(/Verse.org/SpatialMath:)vector3, StartGlobalTransform:(/Verse.org/SpatialMath:)transform, Volume:collision_volume)<transacts>:generator(sweep_hit) = external {}
```

## 引数・戻り値
| 形 | 何を動かすか | 返る範囲 |
|---|---|---|
| ① `(Displacement)` | entity のメッシュを今の位置から | 最初のブロック 1 件と、その手前の Overlap |
| ② `(Displacement, StartGlobalTransform)` | entity のメッシュを指定位置から | 同上 |
| ③ `(Displacement, StartGlobalTransform, Volume)` | 渡した体積だけ | 道のりで当たる全部（digest に「最初のブロックまで」の記述がない） |
- `Displacement` はワールド空間の移動量（cm、LUF）。
- 戻り値: `generator(sweep_hit)`。距離の近い順。

## 失敗・効果
- `<transacts>`。失敗はしない。

## 実機での挙動
（v43.12）
| 場合 | 状況 | 結果 |
|---|---|---|
| 最初から重なり | ① B（A と重なった状態）から前方 500 の C へ | 2 件: A（距離 0、最初から重なっている）、C（距離 250）。Source handle = B、Target handle = A / C のメッシュと entity |
| 一直線 | ① 一直線に並んだ Y1・Y2 へ（最初は重なっていない） | **1 件**（手前の Y1、距離 200）。奥の Y2 は返らない |
| 同じ線上 | ③ 同じ線上を `collision_point` で | **2 件**（Y1 距離 150、Y2 距離 450） |
| 点 | ③ 点で上から C へ | 1 件。`SourceComponent` は false、`SourceMeshHandle.GetComponent[]` は失敗、`GetEntity[]` は呼んだ entity ではない（Overlap の同じ場合と同じく simulation entity のはず。Sweep では simulation entity との一致までは未検証） |
| 子孫 | ① メッシュ付きの親 P から、前方に子 Q がある | 子 Q に当たる（距離 50）。自分の子孫も相手から除外されない |
| メッシュのない親 | ① メッシュのない親 PE（子 CQ にメッシュ）から | 0 件。子のメッシュは Source に使われない |
| 子だけ当たる配置 | ① 親 P のメッシュは当たらず、子のメッシュだけが当たる配置（同じ配置で ② の Overlap も 0 件） | 0 件 |
| 点（頭上から） | ③ 点でキャラクターの頭上から下へ | 2 件: キャラクター（メッシュでない component）、その下の物（別の entity のメッシュでない component。プレイヤーのスポーンパッドと思われるが未検証） |
| 相手側 | 相手の `Queryable = false` | 当たらない |
| 相手側 | 相手の `Disable()` | 当たらない。`Collidable = false` では当たる |
- 片側だけ確認（v44.00 実機）: `キャラ entity 自身の FindSweepHits(下へ 300)（体積なし。Source 側の handle）` → `charEntity.FindSweepHits(down300) n=0 `
- 片側だけ確認（v44.00 実機）: `0.2 倍の cube を前方 300 に置き、キャラへ向けて体積なしで Sweep` → `cubeSweep: [other comp=fail targetComp=transform@other vol=element(other) at=(-82,-95,232)][src=cube][other comp=fail targetComp=transform@other vol=element(other) at=(-111,-103,143)][src=cube]`

## 注意点
- ①② は「最初のブロックで止まる」。奥まで全部欲しい（貫通する弾など）なら ③ の体積・点で調べる。
- 最初から重なっている相手は距離 0 で返る。自前移動で押し出し判定をするときは距離 0 の扱いを決めておく。
- ①② は entity 自身のメッシュだけを動かす。子 entity のメッシュは使わない。一方、相手としては自分の子にも当たる。
- ③ は呼んだ entity 自身も相手になりうる（Overlap と同じ理屈）。
- `mesh_component.Disable()`（component を無効にする。描画だけでなく当たり判定のクエリからも外れた）。見えないけど当たる壁は `Visible = false` で作る（`Visible` の挙動は確かめていない）。
- 置いてある entity を動かした直後の同じフレームの結果には新しい位置が反映される、というリリースノートの記述は v43.10 でも未検証。

## 例
```verse
# 点の Sweep でレイキャストの代わりにする（最初のブロック以外も返る点に注意）
RaycastDown(Context:entity, From:vector3, Length:float)<transacts>:?entity =
    var Result:?entity = false
    Start := transform:
        Translation := From
        Rotation := IdentityRotation()
        Scale := vector3{Left := 1.0, Up := 1.0, Forward := 1.0}
    for (Hit : Context.FindSweepHits(vector3{Up := -Length}, Start, collision_point{})):
        if (not Result?, Other := Hit.TargetMeshHandle.GetEntity[]):
            set Result = option{Other}
    Result
```
（この形はビルドで確認（v43.10）。実行はしていない。体積を渡す形なので `Context` 自身も当たりうる）
