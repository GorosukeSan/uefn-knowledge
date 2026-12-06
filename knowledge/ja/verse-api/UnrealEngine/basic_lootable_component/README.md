# basic_lootable_component

> 要約: ルートプールと選択の仕組みを持つ `lootable_component`。選択時にルートプールを呼び出してルートを返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `lootable_component` that contains loot pools and a selection mechanism that calls into each of them once.
basic_lootable_component<public> := class(lootable_component):
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetLootPools](GetLootPools.md) | Returns this component's loot pools, in the order `SelectLoot` queries them. |
| [AddLootPool](AddLootPool.md) | Adds `Pool` after this component's existing loot pools. A pool that is added more than once is queried once for each tim |
| [RemoveLootPool](RemoveLootPool.md) | Removes the first occurrence of `Pool` from this component's loot pools. Fails if `Pool` is not one of this component's |
| [SelectLoot](SelectLoot.md) | Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results. |

## 注意点
- 実験的（`@experimental`）な機能。
