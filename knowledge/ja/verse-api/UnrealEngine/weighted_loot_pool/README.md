# weighted_loot_pool

> 要約: `Options` から重み付き乱数で選択する `loot_pool`。ウェイトが高い選択肢ほど選ばれやすい。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_pool` that makes weighted random selections from its entries.
# Entries with higher weights are selected more often. `RollCalculator` determines how many independent selections are made in a single call to `SelectLoot`.
weighted_loot_pool<public> := class<concrete>(loot_pool):
    @editable
    # Determines how many independent selections are made from the entries in a single call to `SelectLoot`. Defaults to a fixed count of `1`.
    RollCalculator<public>:loot_roll_calculator = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Returns this pool's entries, in the order `SelectLoot` considers them.
    GetOptions<public>()<reads>:[]weighted_loot_entry = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Adds `Option` after this pool's existing entries.
    AddOption<public>(Option:weighted_loot_entry)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Removes the first instance of `Option` from this pool's entries.
    # Fails if `Option` is not one of this pool's entries.
    RemoveOption<public>(Option:weighted_loot_entry)<transacts><decides>:void = external {}

    # Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot.
    # Stops early if no entry has both a positive weight and selections remaining. A selected entry whose `GetEntryValue` fails adds no loot but still uses up a selection.
    # To change how entries are weighted, use a custom `loot_weight_calculator`.
    # Fails if `GetOptions` returns no entries.
    SelectLoot<override><final>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RollCalculator` `@editable` | `RollCalculator<public>:loot_roll_calculator = external {}` | Determines how many independent selections are made from the entries in a single call to `SelectLoot`. Defaults to a fixed count of `1`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetOptions](GetOptions.md) | Returns this pool's entries, in the order `SelectLoot` considers them. |
| [AddOption](AddOption.md) | Adds `Option` after this pool's existing entries. |
| [RemoveOption](RemoveOption.md) | Removes the first instance of `Option` from this pool's entries. Fails if `Option` is not one of this pool's entries. |
| [SelectLoot](SelectLoot.md) | Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot. Stops early if no |

## 注意点
- 実験的（`@experimental`）な機能。
