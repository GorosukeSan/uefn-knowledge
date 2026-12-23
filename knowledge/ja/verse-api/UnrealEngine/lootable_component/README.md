# lootable_component

> 要約: リクエストに応じてルートを返せるエンティティ用のコンポーネント（抽象）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A component for entities that can return loot on request.
lootable_component<public> := class<final_super><abstract>(component):
    # Returns loot entities, as determined by `Instigator`.
    # Fails if a loot selection cannot be made.
    SelectLoot<public>(Instigator:?entity)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SelectLoot](SelectLoot.md) | Returns loot entities, as determined by `Instigator`. Fails if a loot selection cannot be made. |

## 注意点
- 実験的（`@experimental`）な機能。
