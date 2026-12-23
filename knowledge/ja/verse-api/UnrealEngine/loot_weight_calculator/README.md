# loot_weight_calculator

> 要約: `weighted_loot_entry` の選択ウェイトを計算する抽象クラス。サブクラスで `GetWeight` をオーバーライドする。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Calculates the selection weight of a `weighted_loot_entry`.
# Override `GetWeight` in a subclass to vary an entry's weight based on the `loot_context`.
loot_weight_calculator<public> := class<abstract>:
    # Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
    # Entries with a weight of `0.0` or less are never selected.
    # An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
    GetWeight<public>(Context:loot_context)<transacts>:float
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetWeight](GetWeight.md) | Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot. Entries with a we |

## 注意点
- 実験的（`@experimental`）な機能。
