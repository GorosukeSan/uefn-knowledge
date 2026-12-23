# color_alpha

> 要約: color とアルファ A の組。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
@import_as("/*.FVColorAlpha")
# Represents colors as RGB triples in the ACES 2065-1 color space with an additional alpha channel A.
# This reasons about the `Color` and alpha (`A`) as separate concepts instead of as a single concept.
# All values are stored strictly as unopinionated floats but, when interpreted as a color with alpha,
# ranges for `A` are `0.0` (transparent) to `1.0` (opaque). Color values are not premultiplied.
# Component values are linear (i.e. `*gamma* = 1.0`).
color_alpha<native><public> := struct<concrete><computes><persistable><uht_comparable>:
    @editable
    # `Color` component of this `color_alpha`.
    Color<native><predicts><public>:color = external {}

    @editable
    # Alpha component of this `color_alpha`.
    A<native><predicts><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Color` `@editable` | `Color<native><predicts><public>:color = external {}` | `Color` component of this `color_alpha`. |
| `A` `@editable` | `A<native><predicts><public>:float = external {}` | Alpha component of this `color_alpha`. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `color_alpha{} の既定と MakeColorAlpha(1,0.5,0)（A 省略）` → `default=(Color=(R=0.000000,G=0.000000,B=0.000000),A=0.000000) made=(Color=(R=1.000000,G=0.500000,B=0.000000),A=1.000000)`
- 片側だけ確認（v44.00 実機）: `color_alpha{} / Color だけ指定 / MakeColorAlpha（A 省略）/ MakeColorAlpha（?A := 0.25）の A` → `default_A=0.000000 onlyColor_A=0.000000 make_A=1.000000 makeExplicit_A=0.250000` — 2方向目: v44.00 で既定の A が 0 になった

## 注意点
- v44.00: `color_alpha{}` と `color_alpha{Color := ...}` の既定の `A` は 0.0（v43.12 は 1.0）。`MakeColorAlpha(R, G, B)` で A を省略したときは 1.0。不透明にしたいときは A を明示する（片側だけ確認（v44.00 実機））。
