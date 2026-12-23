# loot_roll_calculator

> 要約: `weighted_loot_pool` が1回の `SelectLoot` 呼び出しで行う選択回数を計算する抽象クラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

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
| 関数 | digest の説明 |
| --- | --- |
| [GetRollCount](GetRollCount.md) | Returns the number of selections to make for `Context`. A value of `0` or less results in no selections. |

## 注意点
- 実験的（`@experimental`）な機能。
