# basic_lootable_component.SelectLoot

> 要約: SourceLootPools のすべてのプールで抽選した entity をまとめて返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results.
SelectLoot<override>(Instigator:?entity)<transacts><decides>:[]entity = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自作プール（2 個）と weighted_loot_pool（3 回）を持つ basic_lootable_component の SelectLoot` → `two pools: n=5(a=4,b=1,other=0) customPoolSeen: instigator=set owner=set | noPools: n=0(a=0,b=0,other=0)`
