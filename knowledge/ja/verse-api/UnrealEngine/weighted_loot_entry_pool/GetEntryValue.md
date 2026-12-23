# weighted_loot_entry_pool.GetEntryValue

> 要約: 中の Pool で抽選した結果を返す（プールの入れ子）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns the result of `Pool.SelectLoot`.
# Fails if `Pool.SelectLoot` fails.
GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自作プールを入れた entry_pool / 既定の entry_pool で GetEntryValue` → `direct=n=2(a=1,b=1,other=0) innerSeen: instigator=set owner=none | default=fail`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentryvalue_example := class(weighted_loot_entry_pool):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        (super:)GetEntryValue[Context]
```
