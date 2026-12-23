# Colors.MakeColorFromSRGBValues

> 要約: sRGB（0〜255 の int）から color を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from the integer sRGB components `Red`, `Green`, and `Blue`.
# Valid sRGB component values are between '0' and '255', inclusive.
MakeColorFromSRGBValues<native><public>((local:)Red:int, (local:)Green:int, (local:)Blue:int)<converges>:color
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeColorFromSRGBValues(255,128,0) と範囲外 (300,-5,0)` → `(0.522310,0.265289,0.041586) over=(0.637827,0.131251,0.025550)`

## 例
```verse
using { /Verse.org/Verse }
using { /Verse.org/Colors }

# 0〜255 に丸めてから作る
SafeRGB(R:int, G:int, B:int)<computes>:color =
    MakeColorFromSRGBValues(Clamp(R, 0, 255), Clamp(G, 0, 255), Clamp(B, 0, 255))
```
