# weighted_loot_entry.SelectAndDecrementCount

> 要約: entry の値を選び、選べる残り回数（MaxSelectionCount）を 1 減らす。残りが 0 なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Selects this entry and returns its loot, counting the selection against `MaxSelectionCount`.
# Fails if this entry has no selections remaining. `GetEntryValue` failing returns an empty array.
SelectAndDecrementCount<final><public>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MaxSelectionCount 1 と無制限の entry で SelectAndDecrementCount ×2` → `max1: first=n=1(a=1,b=0,other=0) second=fail | unlimited: first=n=1(a=1,b=0,other=0) second=n=1(a=1,b=0,other=0)`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Draw(Entry:weighted_loot_entry, Context:loot_context)<transacts>:void =
    # MaxSelectionCount があれば、選ばれるたびに残りが減る
    if (Loot := Entry.SelectAndDecrementCount[Context]):
        Print("drawn: {Loot.Length}")
```
