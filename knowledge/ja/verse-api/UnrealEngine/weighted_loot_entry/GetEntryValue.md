# weighted_loot_entry.GetEntryValue

> 要約: entry が出す entity の配列（protected。派生クラスで決める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Instantiates and returns a set of entities when this entry is selected. Override per new entry type.
# Fails if no loot can be produced.
GetEntryValue<protected>(Context:loot_context)<transacts><decides>:[]entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `weighted_loot_entry を直接継承した entry の GetEntryValue と、それを 2 回引くプール` → `direct=n=1(a=0,b=1,other=0) viaPool=n=2(a=0,b=2,other=0)`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentryvalue_example := class<abstract>(weighted_loot_entry):
    # 何を出すかを決める。ここでは何も出さない
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{}
```
