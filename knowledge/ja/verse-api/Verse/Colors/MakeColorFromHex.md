# Colors.MakeColorFromHex

> 要約: 16 進文字列（#RRGGBB など）から color を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from a CSS-style sRGB `hexString`. Supported formats are:
# * RGB
# * RRGGBB
# * RRGGBBAA
# * #RGB
# * #RRGGBB
# * #RRGGBBAA
# An invalid hex string will return `Black`.
MakeColorFromHex<native><public>(hexString:string)<converges>:color
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeColorFromHex("#FF8000") / ("FF8000") / ("zz")` → `hash=(0.522310,0.265289,0.041586) nohash=(0.522310,0.265289,0.041586) invalid=(0.000000,0.000000,0.000000)`

## 例
```verse
using { /Verse.org/Colors }

Brand()<computes>:color = MakeColorFromHex("#FF8800")
```
