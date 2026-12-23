# weighted_loot_entry_pool

> 要約: 選ばれたときに、入れ子の `loot_pool` から選んだルートを返す `weighted_loot_entry`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `weighted_loot_entry` that returns the loot selected from a nested `loot_pool`.
weighted_loot_entry_pool<public> := class<concrete>(weighted_loot_entry):
    @editable
    # The nested `loot_pool` to select from when this entry is selected. Defaults to an empty `weighted_loot_pool`.
    Pool<public>:loot_pool = external {}

    # Returns the result of `Pool.SelectLoot`.
    # Fails if `Pool.SelectLoot` fails.
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Pool` `@editable` | `Pool<public>:loot_pool = external {}` | The nested `loot_pool` to select from when this entry is selected. Defaults to an empty `weighted_loot_pool`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetEntryValue](GetEntryValue.md) | Returns the result of `Pool.SelectLoot`. Fails if `Pool.SelectLoot` fails. |

## 注意点
- 実験的（`@experimental`）な機能。
