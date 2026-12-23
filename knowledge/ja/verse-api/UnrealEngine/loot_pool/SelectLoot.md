# loot_pool.SelectLoot

> 要約: プールから抽選した entity の配列を返す（派生クラスで決める）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns the entities to be granted as loot, as determined by `Context`.
# Fails if a loot selection cannot be made.
SelectLoot<public>(Context:loot_context)<transacts><decides>:[]entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- v44.00: `自作の loot_pool を基底の型で SelectLoot` → `n=2(a=1,b=1,other=0) seen: instigator=set owner=none`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Roll(Pool:loot_pool, Opener:entity)<transacts>:void =
    Context := loot_context{Instigator := option{Opener}}
    if (Loot := Pool.SelectLoot[Context]):
        Print("loot: {Loot.Length}")
```
