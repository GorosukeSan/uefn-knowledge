# weighted_loot_pool.AddOption

> 要約: 選ばれる候補（weighted_loot_entry）を足す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds `Option` after this pool's existing entries.
AddOption<public>(Option:weighted_loot_entry)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Rolls 4 のプールに a を AddOption（同じ entry を 2 回）` → `options=2 select=n=4 a=4 b=0`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Add(Pool:weighted_loot_pool, Entry:weighted_loot_entry)<transacts>:void =
    Pool.AddOption(Entry)
```
