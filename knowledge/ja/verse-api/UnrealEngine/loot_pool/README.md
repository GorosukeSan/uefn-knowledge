# loot_pool

> 要約: 抽選プールの元になる型です。何が出るかは、派生クラスが決めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
ふだんは派生の[weighted_loot_pool](../weighted_loot_pool/README.md)を使います。ランダムに選ばないプールがほしいときに、この型から自分で作ります。いつも決まった1つを返すプールは、次のように書けます。

```verse
guaranteed_pool := class(loot_pool):
    Reward:castable_concrete_subtype(entity)

    SelectLoot<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{Reward{}}
```

作ったプールは、`AddLootPool`にも、[weighted_loot_entry_pool](../weighted_loot_entry_pool/README.md)の中にも入れられます。`@experimental`なので、公開する島では使えません（v44.10時点）。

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
| 関数 | 説明 |
| --- | --- |
| `SelectLoot` | 出す物のentityを返します。出せないときは失敗します。 |
