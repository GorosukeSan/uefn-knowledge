# basic_lootable_component.GetLootPools

> 要約: 今のプールの配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns this component's loot pools, in the order `SelectLoot` queries them.
GetLootPools<public>()<reads>:[]loot_pool = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空のとき / 1 つ足した後` → `empty=0 afterAdd=1 same=t`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

PoolCount(Chest:basic_lootable_component)<reads>:int =
    Chest.GetLootPools().Length
```
