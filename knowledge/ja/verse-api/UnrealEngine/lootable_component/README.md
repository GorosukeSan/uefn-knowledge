# lootable_component

> 要約: 「頼まれたら中身を返す」componentの元になる型です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
候補から抽選するだけなら、用意されている[basic_lootable_component](../basic_lootable_component/README.md)を使います。この型から派生するのは、抽選とは違う決め方をしたいときです。たとえば「開けた人が持っていない鍵を必ず出す箱」は、`SelectLoot`を自分で書いて作ります。

開ける側は`GetComponent[lootable_component]`で探しておけば、中身の決め方が違う箱も同じコードで開けられます。`@experimental`なので、公開する島では使えません（v44.10時点）。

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
| 関数 | 説明 |
| --- | --- |
| `SelectLoot` | 中身のentityを返します。引数は開けた人で、いなければ`false`。出せないときは失敗します。 |
