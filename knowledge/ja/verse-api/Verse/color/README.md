# color

> 要約: ACES 2065-1 の線形な RGB（R・G・B）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
@import_as("/*.FVColor")
# Represents colors as RGB triples in the ACES 2065-1 color space.
# Component values are linear (i.e. `*gamma* = 1.0`).
color<native><public> := struct<concrete><computes><persistable><uht_comparable>:
    @editable
    # Red component of this `color`.
    R<native><predicts><public>:float = external {}

    @editable
    # Green component of this `color`.
    G<native><predicts><public>:float = external {}

    @editable
    # Blue component of this `color`.
    B<native><predicts><public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `R` `@editable` | `R<native><predicts><public>:float = external {}` | Red component of this `color`. |
| `G` `@editable` | `G<native><predicts><public>:float = external {}` | Green component of this `color`. |
| `B` `@editable` | `B<native><predicts><public>:float = external {}` | Blue component of this `color`. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `color{} の既定、White・Red・sRGB 0.5 灰色の ACES 値、White と MakeColorFromSRGB(1,1,1) の = 比較` → `default=(R=0.000000,G=0.000000,B=0.000000) white=(R=1.000018,G=0.999926,B=0.999927) red=(R=0.439638,G=0.089699,B=0.017510) srgbHalf=(R=0.214045,G=0.214025,B=0.214025) eq=true`
