# weighted_loot_pool.SelectLoot

> 要約: Options の entry を重みで RollCalculator の回数だけ選び、entity を作って返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot.
# Stops early if no entry has both a positive weight and selections remaining. A selected entry whose `GetEntryValue` fails adds no loot but still uses up a selection.
# To change how entries are weighted, use a custom `loot_weight_calculator`.
# Fails if `GetOptions` returns no entries.
SelectLoot<override><final>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `6 回・重み a=0 / b=1、Options なし、Rolls 0、既定の weighted_loot_pool で SelectLoot` → `rolls6 weightA0/B1: n=6(a=0,b=6,other=0) | noOptions: fail | rolls0: n=0(a=0,b=0,other=0) | default: fail`
- 片側だけ確認（v44.00 実機）: `40 回・重み a=1 / b=3 で SelectLoot（偏りを見る）` → `rolls40 weightA1/B3: n=40(a=10,b=30,other=0)`

## 注意点
- Options が空のときと既定の weighted_loot_pool では失敗する。RollCalculator が 0 回なら、成功して空の配列を返す。

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Roll(Pool:weighted_loot_pool, Opener:entity)<transacts>:void =
    if (Loot := Pool.SelectLoot[loot_context{Instigator := option{Opener}}]):
        Print("loot: {Loot.Length}")
```
