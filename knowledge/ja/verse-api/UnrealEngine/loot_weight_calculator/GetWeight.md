# loot_weight_calculator.GetWeight

> 要約: 抽選の重みを返す（派生クラスで決める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns the selection weight of the owning entry for `Context`, evaluated once per call to SelectLoot.
# Entries with a weight of `0.0` or less are never selected.
# An eligible entry with a weight of `Inf` is always selected. If several entries have a weight of `Inf`, the first one returned by `GetOptions` is selected.
GetWeight<public>(Context:loot_context)<transacts>:float
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetWeight が 3.0 を返す派生クラス` → `custom=3.000000`
