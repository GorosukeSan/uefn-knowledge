# collision_interaction

> 要約: 2 つの体積の反応（Ignore・Overlap・Block）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Specifies how a collision volume pair should interact. See collision_profile.
collision_interaction<native><public> := enum:
```

## 値
```verse
Ignore  # The pair will not be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
Overlap  # The pair will be detected by Overlap and Sweep queries. The pair will not collide in the physics simulation.
Block  # The pair will be detected by Overlap and Sweep queries. The pair will collide in the physics simulation.
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StationaryBlockAll と DynamicIgnoreAll の反応を両方向から` → `stationaryBlockAll vs dynamic=B dynamicIgnoreAll vs stationary=I`
