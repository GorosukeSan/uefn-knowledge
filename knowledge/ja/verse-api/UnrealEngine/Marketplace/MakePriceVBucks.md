# Marketplace.MakePriceVBucks

> 要約: V-Bucks の価格を作る（GetPriceVBucks で読み戻せる）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 宣言
```verse
MakePriceVBucks<native><public>(Amount:float)<converges>:price_vbucks
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- v44.00: `MakePriceVBucks(500) / (-1) / (1.5) を読み戻す` → `500.000000 neg=-1.000000 frac=1.500000`

## 例
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Price():price_vbucks =
    MakePriceVBucks(500.0)
```

## 関連
- [price_vbucks](../price_vbucks/README.md)
