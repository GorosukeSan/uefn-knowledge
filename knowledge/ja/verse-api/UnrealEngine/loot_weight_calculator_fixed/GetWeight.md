# loot_weight_calculator_fixed.GetWeight

> 要約: 決まった重み（Weight）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns `Weight`, ignoring `Context`.
GetWeight<override><final>(Context:loot_context)<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / Weight 2.5 / Weight 0 の GetWeight` → `default=1.000000 2.5=2.500000 0=0.000000`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Weight(Calc:loot_weight_calculator_fixed, Context:loot_context)<transacts>:float =
    Calc.GetWeight(Context)
```
