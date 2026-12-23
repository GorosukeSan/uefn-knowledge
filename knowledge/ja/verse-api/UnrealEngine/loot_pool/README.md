# loot_pool

> 要約: ルートを生成するクラスすべての基底クラス（抽象）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Base class of all loot-generating classes.
loot_pool<native><public> := class<abstract><unique>:
    # Returns the entities to be granted as loot, as determined by `Context`.
    # Fails if a loot selection cannot be made.
    SelectLoot<public>(Context:loot_context)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SelectLoot](SelectLoot.md) | Returns the entities to be granted as loot, as determined by `Context`. Fails if a loot selection cannot be made. |

## 注意点
- 実験的（`@experimental`）な機能。
