# weighted_loot_entry_item

> 要約: 選ばれたときに `EntityType` の新しいインスタンスを返す `weighted_loot_entry`。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `weighted_loot_entry` that returns a new instance of `EntityType` when selected.
weighted_loot_entry_item<public> := class<concrete>(weighted_loot_entry):
    @editable
    # The type of `entity` to instantiate when this entry is selected.
    EntityType<public>:castable_concrete_subtype(entity) = external {}

    # Returns an array containing one new instance of `EntityType`, constructed with default values.
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EntityType` `@editable` | `EntityType<public>:castable_concrete_subtype(entity) = external {}` | The type of `entity` to instantiate when this entry is selected. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetEntryValue](GetEntryValue.md) | Returns an array containing one new instance of `EntityType`, constructed with default values. |

## 注意点
- 実験的（`@experimental`）な機能。
