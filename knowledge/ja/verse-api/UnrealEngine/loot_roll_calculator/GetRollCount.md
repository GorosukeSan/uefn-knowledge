# loot_roll_calculator.GetRollCount

> 要約: 抽選する回数を返す（派生クラスで決める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns the number of selections to make for `Context`.
# A value of `0` or less results in no selections.
GetRollCount<public>(Context:loot_context)<transacts>:int
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetRollCount が 2 を返す派生クラス` → `custom=2`

## 注意点
- 公式ドキュメントでは、`weighted_loot_pool` の `RollCalculator` の既定は `loot_roll_calculator_fixed{Rolls := 1}`（実機ではない）。返した回数と戻り値の配列の長さは一致しない。1 回の抽選で何も出ないことも、入れ子の `loot_pool` が複数を返すこともある。

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

two_rolls := class(loot_roll_calculator):
    # 状況に関係なく 2 回引く
    GetRollCount<override>(Context:loot_context)<transacts>:int = 2
```
