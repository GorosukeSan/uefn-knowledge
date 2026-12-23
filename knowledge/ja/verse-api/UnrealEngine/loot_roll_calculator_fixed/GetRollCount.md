# loot_roll_calculator_fixed.GetRollCount

> 要約: 決まった回数（Rolls）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns `Rolls`, ignoring `Context`.
GetRollCount<override><final>(Context:loot_context)<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / Rolls 3 の GetRollCount` → `default=1 3=3`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Count(Calc:loot_roll_calculator_fixed, Context:loot_context)<transacts>:int =
    Calc.GetRollCount(Context)
```
