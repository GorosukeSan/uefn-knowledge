# basic_lootable_component.AddLootPool

> 要約: 抽選に使うプールを足す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds `Pool` after this component's existing loot pools.
# A pool that is added more than once is queried once for each time it was added.
AddLootPool<public>(Pool:loot_pool)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a を 2 回出すプールと b を 1 回出すプールを足して SelectLoot` → `pools=2 select=n=3 a=2 b=1`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Fill(Chest:basic_lootable_component, Pool:loot_pool)<transacts>:void =
    Chest.AddLootPool(Pool)
```
