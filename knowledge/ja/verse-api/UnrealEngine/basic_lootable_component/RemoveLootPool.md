# basic_lootable_component.RemoveLootPool

> 要約: プールを外す。入っていなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Removes the first occurrence of `Pool` from this component's loot pools.
# Fails if `Pool` is not one of this component's loot pools.
RemoveLootPool<public>(Pool:loot_pool)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a のプールと b のプールを足して a を外す → もう一度外す → SelectLoot` → `remove=ok again=fail left=1 select=n=1 a=0 b=1`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Empty(Chest:basic_lootable_component, Pool:loot_pool)<transacts>:void =
    # 登録されていないプールを外そうとすると失敗する
    if (Chest.RemoveLootPool[Pool]):
        Print("pool removed")
```
