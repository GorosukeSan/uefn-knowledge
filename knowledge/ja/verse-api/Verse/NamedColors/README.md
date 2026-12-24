# NamedColors

> 要約: `Red`や`SkyBlue`のような、名前の付いた色の一覧です。`using { /Verse.org/Colors }`を書いて、`NamedColors.Orange`のように使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Colors/NamedColors`

## 使いどころ
試作の色分けや、警告の赤のように、細かい色合いにこだわらない所で手早く使えます。宣言に色の値は書かれていないので、正確な値が必要なら、`MakeSRGBFromColor`で0〜1の3つの数に戻して調べます。

作品の配色を決めたら、色コードを[MakeColorFromHex](../Colors/README.md)に渡した定数を1か所に並べておくと、あとでまとめて変えられます。

`NamedColors`を直接`using`すると`Red`だけで書けますが、同じ名前の変数とぶつかりやすくなるので、`NamedColors.`を付けて書くのがオススメです。

## 使い方
残り時間で、文字の色を選ぶ関数です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Colors }

GetTimeColor<public>(SecondsLeft:float):color =
    if (SecondsLeft <= 5.0):
        NamedColors.Red
    else if (SecondsLeft <= 15.0):
        NamedColors.Orange
    else:
        NamedColors.White
```

## 間違えやすい名前
- いちばん鮮やかな緑は`Lime`です。色相120・鮮やかさ1・明るさ1の色になります（v44.00）。
- `Silver`は`Gray`より明るい灰色です（v44.00）。
- 透明を表す色はありません。透明度は、使う側の`DefaultOpacity`などで決めます。

## 一覧
型はどれも`color`です。

| 系統 | 名前 |
| --- | --- |
| 赤・ピンク | `IndianRed`、`LightCoral`、`Salmon`、`DarkSalmon`、`LightSalmon`、`Crimson`、`Red`、`Firebrick`、`DarkRed`、`Pink`、`LightPink`、`Hotpink`、`DeepPink`、`MediumVioletRed`、`PaleVioletred` |
| オレンジ・黄 | `Coral`、`Tomato`、`OrangeRed`、`DarkOrange`、`Orange`、`Gold`、`Yellow`、`LightYellow`、`LemonChiffon`、`LightGoldenrodYellow`、`PapayaWhip`、`Moccasin`、`PeachPuff`、`PaleGoldenrod`、`Khaki`、`DarkKhaki` |
| 緑 | `GreenYellow`、`Chartreuse`、`LawnGreen`、`Lime`、`LimeGreen`、`PaleGreen`、`LightGreen`、`MediumSpringGreen`、`SpringGreen`、`MediumSeaGreen`、`SeaGreen`、`ForestGreen`、`Green`、`DarkGreen`、`YellowGreen`、`OliveDrab`、`Olive`、`DarkOliveGreen`、`MediumAquamarine`、`DarkSeaGreen` |
| 青緑・水色 | `LightSeaGreen`、`DarkCyan`、`Teal`、`Aqua`、`Cyan`、`LightCyan`、`PaleTurquoise`、`Aquamarine`、`Turquoise`、`MediumTurquoise`、`DarkTurquoise`、`CadetBlue` |
| 青 | `SteelBlue`、`LightSteelBlue`、`PowderBlue`、`LightBlue`、`SkyBlue`、`LightSkyBlue`、`DeepSkyBlue`、`DodgerBlue`、`CornflowerBlue`、`RoyalBlue`、`Blue`、`MediumBlue`、`DarkBlue`、`Navy`、`MidnightBlue` |
| 紫 | `Lavender`、`Thistle`、`Plum`、`Violet`、`Orchid`、`Fuchsia`、`Magenta`、`MediumOrchid`、`MediumPurple`、`BlueViolet`、`DarkViolet`、`DarkOrchid`、`DarkMagenta`、`Purple`、`Indigo`、`SlateBlue`、`DarkSlateBlue`、`MediumSlateBlue` |
| 茶 | `Cornsilk`、`BlanchedAlmond`、`Bisque`、`NavajoWhite`、`Wheat`、`Burlywood`、`Tan`、`RosyBrown`、`SandyBrown`、`Goldenrod`、`DarkGoldenrod`、`Peru`、`Chocolate`、`SaddleBrown`、`Sienna`、`Brown`、`Maroon` |
| 白に近い色 | `White`、`Snow`、`Honeydew`、`MintCream`、`Azure`、`AliceBlue`、`GhostWhite`、`WhiteSmoke`、`SeaShell`、`Beige`、`OldLace`、`FloralWhite`、`Ivory`、`AntiqueWhite`、`Linen`、`LavenderBlush`、`MistyRose` |
| 灰・黒 | `Gainsboro`、`LightGray`、`LightGrey`、`Silver`、`DarkGray`、`DarkGrey`、`Gray`、`Grey`、`DimGray`、`DimGrey`、`LightSlateGray`、`LightSlateGrey`、`SlateGray`、`SlateGrey`、`DarkSlateGray`、`DarkSlateGrey`、`Black` |

## 関連
- [Colors（色を作る関数）](../Colors/README.md)
