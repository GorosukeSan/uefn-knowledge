# AI.MakeNavigationTarget

> 要約: 任意の位置から `navigation_target` を作る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Generate a navigation_target from any position.
MakeNavigationTarget<native><public>(Position:(/Verse.org/SpatialMath:)vector3):navigation_target

# Generate a navigation_target from any position.
MakeNavigationTarget<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3):navigation_target = external {}

# Generate a navigation_target from an agent.
MakeNavigationTarget<native><public>(Agent:agent):navigation_target
```

- オーバーロード: 3 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
