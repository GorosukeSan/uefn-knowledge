# Colors.MakeHSVFromColor

> 要約: ACES の color を sRGB に直して HSV（Hue 度・Saturation・Value）の組にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an HSV `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB and applying the HSV color model.
MakeHSVFromColor<native><public>(InColor:color):tuple(float, float, float)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Red / Lime / Blue / Black / White の MakeHSVFromColor` → `red=(0.000000,1.000000,1.000000) lime=(120.000000,1.000000,1.000000) blue=(240.000000,1.000000,1.000000) black=(0.000000,0.000000,0.000000) white=(0.000000,0.000000,1.000000)`
- 片側だけ確認（v44.00 実機）: `MakeColorFromHSV(200,0.5,0.8) と (400,1,1) を読み戻す` → `hsv(200,0.5,0.8)->(200.000000,0.500000,0.800000) hsv(400,1,1)->(40.000000,1.000000,1.000000)`

## 例
```verse
using { /Verse.org/Colors }

# 明るさ（HSV の Value）を返す。効果指定子の無い関数の中で呼ぶ
BrightnessOf(C:color):float =
    HSV := MakeHSVFromColor(C)
    HSV(2)
```
