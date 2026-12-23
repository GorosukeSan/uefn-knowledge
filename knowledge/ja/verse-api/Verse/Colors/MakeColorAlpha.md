# Colors.MakeColorAlpha

> 要約: RGB と A（既定 1.0）から color_alpha を作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Makes a new `color_alpha` from individual `R`, `G`, `B`, `A` component values.
MakeColorAlpha<public>(R:float, G:float, B:float, ?A:float = external {})<computes>:color_alpha = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeColorAlpha(1,0.5,0.25) と ?A := 0.5` → `default=(1.000000,0.500000,0.250000,1.000000) a0.5=(0.500000)`

## 例
```verse
using { /Verse.org/Colors }

# sRGB の赤を半透明にする
HalfRed()<computes>:color_alpha =
    color_alpha{Color := MakeColorFromSRGB(1.0, 0.0, 0.0), A := 0.5}
```
