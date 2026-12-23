# loot_context

> 要約: ルートが要求されたとき `loot_pool` に渡されるデータ。要求者 `Instigator` と所有者 `Owner` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Data passed to a `loot_pool` when loot is requested.
loot_context<public> := class:
    # The entity that loot is being selected for.
    Instigator<public>:?entity = external {}

    # The `lootable_component` that initiated this call to `SelectLoot`.
    Owner<public>:?lootable_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Instigator` | `Instigator<public>:?entity = external {}` | The entity that loot is being selected for. |
| `Owner` | `Owner<public>:?lootable_component = external {}` | The `lootable_component` that initiated this call to `SelectLoot`. |

## 注意点
- 実験的（`@experimental`）な機能。
