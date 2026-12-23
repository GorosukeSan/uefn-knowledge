# Colors.MakeSRGBFromColor

> 要約: ACES の color を sRGB の 3 成分の組にする。範囲外の color は 0〜1 に丸められず、1 を超える値や負の値も返る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an sRGB `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB.
MakeSRGBFromColor<native><public>(InColor:color)<converges>:tuple(float, float, float)
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `sRGB 値 (255,128,0)・Red・sRGB(0.5,0.5,0.5) を MakeSRGBFromColor` → `srgb(255,128,0)->(1.000000,0.501961,0.000000) red=(1.000000,-0.000000,-0.000000) gray=(0.500000,0.500000,0.500000)`
- 片側だけ確認（v44.00 実機）: `範囲外の color{R=2, G=0, B=-1} を MakeSRGBFromColor（丸めるか）` → `over=(1.947450,-8.383422,1.058281)`
- 片側だけ確認（v44.00 実機）: `往復: 範囲外の sRGB（1.5, -0.2, 2.0）から MakeColorFromSRGB で作り、MakeSRGBFromColor で戻す。White*4 と Black-White も` → `MakeColorFromSRGB(1.5,-0.2,2.0) -> aces (R=2.006880,G=0.733973,B=4.362324) -> back to srgb (1.500000,0.200000,2.000000) | White*4 -> (1.824796,1.824796,1.824796) | Black-White -> (1.000000,1.000000,1.000000)`
- 片側だけ確認（v44.00 実機）: `境界の入力: 1 を少し超える値（1.0 / 1.0001 / 1.5 / 100）と、負の値（-0.0001 / -1）を 1 チャンネルずつ変換（丸めるなら 1 や 0 で止まる）` → `R channel: 1.0=(1.495969,-3.569572,-0.197986) 1.0001=(1.496034,-3.569929,-0.198006) 1.5=(1.781431,-5.354359,-0.296979) 100=(10.511632,-356.957237,-19.798617) | G channel: -0.0001=(-0.001465,0.001774,-0.000198) -1=(-14.654865,1.148821,-1.977155)`

## 仕様
- 0〜1 に丸めない。ACES の色が sRGB の範囲（色域）の外なら、sRGB の値が 1 を超えたり負になったりする（`color{R:=2, G:=0, B:=1}` の G は -8.38。UEFN 実機）。
- 往復: `MakeColorFromSRGB(a)` → `MakeSRGBFromColor` で `a` に戻る（`(0.5, 0.5, 0.5)` → `(0.5, 0.5, 0.5)`。UEFN 実機の記録と再計算が一致）。ただし入力が負だと絶対値で戻る（`-0.2` は `0.2`）。

## 注意点
- 範囲外の color は丸められない。color{R=2, G=0, B=-1} は (1.947450, -8.383422, 1.058281) になる。

## 例
```verse
using { /Verse.org/Verse }
using { /Verse.org/Colors }

# sRGB の 0〜255 の整数にする（丸めと範囲内への収めを含む）
Byte(X:float)<reads>:int =
    if (V := Round[X * 255.0]) then Clamp(V, 0, 255) else 0

ToByte(C:color)<reads>:tuple(int, int, int) =
    SRGB := MakeSRGBFromColor(C)
    (Byte(SRGB(0)), Byte(SRGB(1)), Byte(SRGB(2)))
```
