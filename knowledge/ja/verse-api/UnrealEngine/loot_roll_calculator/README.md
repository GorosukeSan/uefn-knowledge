# loot_roll_calculator

> 要約: 1回の抽選で何個引くかを決める型です。派生クラスの`GetRollCount`に書きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
個数を乱数で決めたり、人によって変えたりするときに使います。いつも同じ数なら[loot_roll_calculator_fixed](../loot_roll_calculator_fixed/README.md)です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/Random }

# 1〜3個をランダムに
random_rolls := class(loot_roll_calculator):
    GetRollCount<override>(Context:loot_context)<transacts>:int =
        GetRandomInt(1, 3)

MakePool():weighted_loot_pool =
    weighted_loot_pool{RollCalculator := random_rolls{}}
```

作った物は[weighted_loot_pool](../weighted_loot_pool/README.md)の`RollCalculator`に入れます。0以下を返すと、何も引かずに空の結果になります。

引いた数と、返ってくるアイテムの数は同じとは限りません。何も出さない候補もあれば、1回で何個も出す候補もあるためです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Calculates how many selections a `weighted_loot_pool` makes in a single call to `SelectLoot`.
# Override `GetRollCount` in a subclass to vary the number of selections based on the `loot_context`.
loot_roll_calculator<public> := class<abstract>:
    # Returns the number of selections to make for `Context`.
    # A value of `0` or less results in no selections.
    GetRollCount<public>(Context:loot_context)<transacts>:int
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetRollCount` | 引く個数を返します。 |
