# Marketplace.GetPriceVBucks

> 要約: price_vbucks の V-Bucks の額を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
GetPriceVBucks<native><public>(P:price_vbucks):float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakePriceVBucks(0) / (1000000) を GetPriceVBucks` → `0=0.000000 1000000=1000000.000000`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Show(Price:price_vbucks):void =
    Print("price: {GetPriceVBucks(Price)} V-Bucks")
```
