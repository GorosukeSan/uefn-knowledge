# color_alpha

> 要約: [color](../color/README.md)に不透明度`A`を足した組です。`A`は`0.0`が透明、`1.0`が不透明です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Colors`

## 使い方
半透明の色を1つの値で持ち回るときと、色を重ねた結果を計算するときに使います。次の例は、元の色に「うっすら赤」を重ねた色の板を作ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/UI }

# 元の色に、うっすら赤を重ねた板
MakeDangerPanel(Base:color)<transacts><decides>:color_block =
    Tint := MakeColorAlpha(1.0, 0.1, 0.1, ?A := 0.4)
    Opaque := MakeColorAlpha(Base.R, Base.G, Base.B)
    Mixed := Over[Tint, Opaque]
    color_block{DefaultColor := Mixed.Color}
```

`Over[上の色, 下の色]`は、重ねたときに見える色を返します。失敗するのは、両方の`A`が`0.0`のときだけです。

UIのウィジェットは、色と不透明度を別々に受け取ります。不透明度の方は0〜1に限った型なので、`A`をそのまま渡すとコンパイルできません。`Color`だけを渡すか、不透明度は数値で直接書きます。

## 動きと注意点
`A`は必ず書いてください。`color_alpha{Color := ...}`と省いたときの`A`は、v44.10では、Verse VMを使わないセッションで`0.0`、使うセッションで`1.0`でした。前者では色が見えなくなります。

`MakeColorAlpha(R, G, B)`で省いた場合は、どちらのセッションでも`1.0`です。成分から作るときは、こちらを使うと安全です。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Color` | `color` | 色 |
| `A` | `float` | 不透明度。`0.0`〜`1.0` |

## 関連
- [color](../color/README.md)
- [Colors](../Colors/README.md)
