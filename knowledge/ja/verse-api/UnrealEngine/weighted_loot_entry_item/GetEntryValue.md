# weighted_loot_entry_item.GetEntryValue

> 要約: EntityType の entity を 1 つ作って返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns an array containing one new instance of `EntityType`, constructed with default values.
GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 挙動のまとめ
- `@experimental`（v44.00）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `EntityType := p36_loot_b / 既定の EntityType で GetEntryValue` → `direct=n=1(a=0,b=1,other=0) default=n=1(a=0,b=0,other=1)`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentryvalue_example := class(weighted_loot_entry_item):
    GetEntryValue<override>(Context:loot_context)<transacts><decides>:[]entity =
        (super:)GetEntryValue[Context]
```
