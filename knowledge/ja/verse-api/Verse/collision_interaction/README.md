# collision_interaction

> 要約: 2 つの体積の反応（Ignore・Overlap・Block）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Specifies how a collision volume pair should interact. See collision_profile.
collision_interaction<native><public> := enum:
    # The pair will not be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
    Ignore
    # The pair will be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
    Overlap
    # The pair will be detected by Overlap and Sweep queries. The pair will collide in the physics simulation.
    Block
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StationaryBlockAll と DynamicIgnoreAll の反応を両方向から` → `stationaryBlockAll vs dynamic=B dynamicIgnoreAll vs stationary=I`

## 仕様
- クエリでの使われ方（digest の `FindSweepHits` の説明）: 最初の `Block` までのすべての `Overlap` が返り、距離順で、`Block` が最後。UEFN 実機の記録では `Ignore` のプロファイルでも `FindOverlapHits` / `FindSweepHits` が 1 件返っていて、`Ignore` で検出されない、という説明どおりにはなっていない。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Describe(I:collision_interaction):string =
    case (I):
        collision_interaction.Ignore => "ignore"
        collision_interaction.Overlap => "overlap"
        collision_interaction.Block => "block"
```
