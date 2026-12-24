# loot_context

> 要約: 抽選するときに渡す「誰のための、どの箱の抽選か」です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
[loot_weight_calculator](../loot_weight_calculator/README.md)や[loot_roll_calculator](../loot_roll_calculator/README.md)を自作して、開けた人によって確率や回数を変えるときに読みます。

プールを直接使うときは`Pool.SelectLoot[loot_context{Instigator := option{Player}}]`のように自分で作ります。`Owner`に箱が入るのは[basic_lootable_component](../basic_lootable_component/README.md)から抽選したときで、直接呼んだ場合は渡した値のままでした（v44.00）。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Instigator` | `?entity` | 抽選する人のentity。いなければ`false`。 |
| `Owner` | `?lootable_component` | 抽選を始めた箱のcomponent。直接呼んだときは`false`。 |
