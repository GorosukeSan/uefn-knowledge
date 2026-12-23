# AI.MakeNavigationTarget

> 要約: 任意の位置から `navigation_target` を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/AI`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 位置から作った navigation_target を `navigatable.NavigateTo` に渡し、Reached で着いた

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 位置から navigation_target を作る。NPC の移動先として使える。
makenavigationtarget_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Target := MakeNavigationTarget(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
        Print("移動先を作った")
```
