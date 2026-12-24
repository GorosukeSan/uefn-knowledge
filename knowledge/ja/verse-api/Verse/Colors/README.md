# Colors

> 要約: 色（`color`）を作る・変換する・計算する関数のモジュールです。16進数の色コードや、0〜255の値、色相からUIや光の色を作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Colors`

## 色の作り方
| 持っている物 | 使う物 |
| --- | --- |
| `Orange`のような色の名前 | [NamedColors](../NamedColors/README.md) |
| `"#FF8000"`のような色コード | `MakeColorFromHex("#FF8000")` |
| 0〜255の3つの数 | `MakeColorFromSRGBValues(255, 128, 0)` |
| 0〜1の3つの数 | `MakeColorFromSRGB(1.0, 0.5, 0.0)` |
| 色相・鮮やかさ・明るさ | `MakeColorFromHSV(30.0, 1.0, 1.0)` |
| 電球や昼の光の色温度 | `MakeColorFromTemperature(3000.0)` |

画像ソフトや配色サイトで見た色は、上の関数を通してください。`color{R := 1.0, G := 0.5, B := 0.0}`と直接書くと、別の色になります。`color`の中身は、画面の色とは別の基準（ACES 2065-1）で持っているためです。`"#FF8000"`から作ると、中の値は(0.522, 0.265, 0.042)です（v44.00）。

## 使い方
残り体力の割合に合わせて、赤から緑へ色を変える棒です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

health_bar_view<public> := class:

    Bar<public>:color_block = color_block{DefaultDesiredSize := vector2{X := 300.0, Y := 24.0}}

    # 体力が変わったときに呼ぶ。Ratioは0〜1
    Update<public>(Ratio:float):void =
        Amount := Clamp(Ratio, 0.0, 1.0)
        # 0で赤、0.5で黄、1で緑
        Bar.SetColor(MakeColorFromHSV(120.0 * Amount, 1.0, 1.0))
        Bar.SetDesiredSize(vector2{X := 300.0 * Amount, Y := 24.0})
```

色相は0が赤、120が緑、240が青です。割合に120を掛けるだけで、途中に黄色が入ります。赤と緑を混ぜて作るより、くすみません。

## 動きと注意点
- `MakeColorFromHSV`の色相は0〜360の度です。0〜1の値を渡すと、ほとんど赤になります。360を超えた分は1周戻り、400は40と同じです。
- `MakeColorFromHex`は、読めない文字列だと失敗せずに黒を返します。表示が真っ黒になったら、色コードの綴りを疑ってください。
- `MakeColorFromSRGBValues`や`MakeColorFromSRGB`に0〜255や0〜1の外の値を渡しても、範囲内には直されません。計算した値は、先に`Clamp`で収めます。
- `+`・`-`・`*`の結果も丸められません。黒から白を引くと、マイナスの色になります。`Color / 0.0`は失敗します。
- 今の色の色相だけをずらしたいときは、`MakeHSVFromColor`で3つの数に分けて、変えてから作り直します。
- 透明度は`color`にはありません。`color_block`の`DefaultOpacity`のように別の値で渡すか、`color_alpha`を使います。`Over[手前, 奥]`は、2つの`color_alpha`を重ねた色を返し、両方とも透明なら失敗します。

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

# Makes an ACES 2065-1 `color` from the integer sRGB components `Red`, `Green`, and `Blue`.
# Valid sRGB component values are between '0' and '255', inclusive.
MakeColorFromSRGBValues<native><public>((local:)Red:int, (local:)Green:int, (local:)Blue:int)<converges>:color

# Makes an ACES 2065-1 `color` from sRGB components `Red`, `Green`, and `Blue`.
# Normal sRGB component values are between `0.0` and `1.0`, but this can handle larger values.
MakeColorFromSRGB<native><public>((local:)Red:float, (local:)Green:float, (local:)Blue:float)<converges>:color

# Makes an ACES 2065-1 `color` from `Hue`, `Saturation`, and `Value` components.
# Components use the HSV color model in the sRGB color space. Expected ranges:
# * `0.0 <= Hue <= 360.0`
# * `0.0 <= Saturation <= 1.0`
# * `0.0 <= Value <= 1.0`
# Values out of expected ranges will undergo range reduction and conversion.
MakeColorFromHSV<native><public>(Hue:float, Saturation:float, Value:float)<converges>:color

# Makes an ACES 2065-1 `color` from the chromaticity of a blackbody radiator at `Temperature` Kelvin.
# `Temperature` is clamped such that `0 <= Temperature`.
MakeColorFromTemperature<native><public>(Temperature:float)<converges>:color

# Makes an sRGB `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB.
MakeSRGBFromColor<native><public>(InColor:color)<converges>:tuple(float, float, float)

# Makes an HSV `tuple` by converting `InColor` from an ACES 2065-1 `color` to sRGB and applying the HSV color model.
MakeHSVFromColor<native><public>(InColor:color):tuple(float, float, float)

@available {MinUploadedAtFNVersion := 3800}
# Makes a new `color_alpha` from individual `R`, `G`, `B`, `A` component values.
MakeColorAlpha<public>(R:float, G:float, B:float, ?A:float = external {})<computes>:color_alpha = external {}

@available {MinUploadedAtFNVersion := 3800}
# Blend colors `CA1` and `CA2` with `CA1` over `CA2` using two non-premultiplied `color_alpha` values.
# Alpha components are clamped between `0.0` and `1.0`. Fails if the value of both clamped Alpha components are `0.0`.
Over<public>(CA1:color_alpha, CA2:color_alpha)<decides><reads>:color_alpha = external {}

# Makes an ACES 2065-1 `color` from the component-wise sum of `c0` and `c1`.
(/Verse.org/Colors:)operator'+'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from the component-wise difference of `c0` and `c1`.
(/Verse.org/Colors:)operator'-'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from the component-wise product of `c0` and `c1`.
(/Verse.org/Colors:)operator'*'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:float)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:int)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:float, c:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:int, c:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:float)<decides><converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:int)<decides><converges>:color
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `MakeColorFromHex` | 色コードから作る。`#`は省ける。3桁・6桁・8桁を読める。 |
| `MakeColorFromSRGBValues`、`MakeColorFromSRGB` | 0〜255の整数、0〜1の小数から作る。 |
| `MakeColorFromHSV` | 色相（0〜360）・鮮やかさ・明るさ（0〜1）から作る。 |
| `MakeColorFromTemperature` | 色温度（ケルビン）から作る。低いほど赤い。 |
| `MakeSRGBFromColor`、`MakeHSVFromColor` | 色を3つの数に戻す。 |
| `MakeColorAlpha` | 透明度付きの色を作る。透明度を省くと1。 |
| `Over` | 透明度付きの色を重ねる。 |
| `+`、`-`、`*`、`/` | 成分ごとに計算する。`Color * 0.5`で暗くなる。 |

## 関連
- [NamedColors](../NamedColors/README.md)
- [learn: 色の指定](https://learn.gorosuke.net/useful-api/ui/color/)
