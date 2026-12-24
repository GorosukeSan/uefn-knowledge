# Marketplace.GetPriceVBucks

> 要約: price_vbucks の V-Bucks の額を返す。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
GetPriceVBucks<native><public>(P:price_vbucks):float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `MakePriceVBucks(0) / (1000000) を GetPriceVBucks` → `0=0.000000 1000000=1000000.000000`
- v44.10: 価格を 100 と 1234 にした `offer` の `Price` を `price_vbucks[Item.Price]` でキャストして渡す → `100.000000` と `1234.000000`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Show(Price:price_vbucks):void =
    Print("price: {GetPriceVBucks(Price)} V-Bucks")
```

## 関連
- [price_vbucks](../price_vbucks/README.md)
