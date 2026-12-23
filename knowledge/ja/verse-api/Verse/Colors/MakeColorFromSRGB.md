# Colors.MakeColorFromSRGB

> 要約: sRGB（0〜1）から color（リニア）を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from sRGB components `Red`, `Green`, and `Blue`.
# Normal sRGB component values are between `0.0` and `1.0`, but this can handle larger values.
MakeColorFromSRGB<native><public>((local:)Red:float, (local:)Green:float, (local:)Blue:float)<converges>:color
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeColorFromSRGB(0.5,0.5,0.5) の R,G,B と MakeSRGBFromColor で戻した値` → `linear=(0.214045,0.214025,0.214025) back=(0.500000,0.500000,0.500000)`

## 例
```verse
using { /Verse.org/Colors }

# sRGB の暗い橙（#CC6600）
DarkOrange()<computes>:color = MakeColorFromSRGB(0.8, 0.4, 0.0)
```
