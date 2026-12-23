# loot_weight_calculator.GetWeight

> 要約: 抽選の重みを返す（派生クラスで決める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
# Entries with a weight of `0.0` or less are never selected.
# An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
GetWeight<public>(Context:loot_context)<transacts>:float
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetWeight が 3.0 を返す派生クラス` → `custom=3.000000`

## 注意点
- 公式ドキュメントでは、`weighted_loot_entry.WeightCalculator` の既定は `loot_weight_calculator_fixed{Weight := 1.0}`。重み 0.0 以下のエントリは選ばれず、`Inf` は常に選ばれる（`MaxSelectionCount` が無ければ毎回）。`MaxSelectionCount` が 0 のエントリも選ばれない（実機ではない）。

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getweight_example := class(loot_weight_calculator):
    # インスティゲーターがいるときだけ重くする
    GetWeight<override>(Context:loot_context)<transacts>:float =
        if (Context.Instigator?):
            2.0
        else:
            1.0
```
