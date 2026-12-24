# texture_block

> 要約: テクスチャを表示するウィジェット。画像・ティント・希望サイズ・タイリングの初期値を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# A widget to display a texture.
texture_block<native><public> := class(widget):
    # The image to render. Used only during initialization of the widget and not modified by SetImage.
    DefaultImage<native><public>:texture

    # Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint.
    DefaultTint<native><public>:color = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # The horizontal tiling option. Used only during initialization of the widget and not modified by SetTiling.
    DefaultHorizontalTiling<native><public>:image_tiling = external {}

    # The vertical tiling option. Used only during initialization of the widget and not modified by SetTiling.
    DefaultVerticalTiling<native><public>:image_tiling = external {}

    # Sets the image to render.
    SetImage<native><public>(InImage:texture):void

    # Gets the image to render.
    GetImage<native><public>():texture

    # Sets the tint applied to the image.
    SetTint<native><public>(InColor:color):void

    # Gets the tint applied to the image.
    GetTint<native><public>():color

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2

    # Sets the tiling option when the image is smaller than the allocated size.
    SetTiling<native><public>(InHorizontalTiling:image_tiling, InVerticalTiling:image_tiling):void

    # Gets the tiling option.
    GetTiling<native><public>():tuple(image_tiling, image_tiling)
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultImage` | `DefaultImage<native><public>:texture` | 描画する画像。ウィジェットの初期化時にだけ使われ、SetImage では書き換わらない。 |
| `DefaultTint` | `DefaultTint<native><public>:color = external {}` | 画像にかける色味（tint）。ウィジェットの初期化時にだけ使われ、SetTint では書き換わらない。 |
| `DefaultDesiredSize` | `DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | このウィジェットが表示したい大きさ。ウィジェットの初期化時にだけ使われ、SetDesiredSize では書き換わらない。 |
| `DefaultHorizontalTiling` | `DefaultHorizontalTiling<native><public>:image_tiling = external {}` | 横方向のタイリング設定。ウィジェットの初期化時にだけ使われ、SetTiling では書き換わらない。 |
| `DefaultVerticalTiling` | `DefaultVerticalTiling<native><public>:image_tiling = external {}` | 縦方向のタイリング設定。ウィジェットの初期化時にだけ使われ、SetTiling では書き換わらない。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `SetImage` | 描画する画像を `InImage` に設定する。 |
| `GetImage` | 描画する画像（`texture`）を返す。 |
| [SetTint](SetTint.md) | 画像に適用する色味を `InColor` に設定する。 |
| [GetTint](GetTint.md) | 画像に適用している色味（`color`）を返す。 |
| [SetDesiredSize](SetDesiredSize.md) | このウィジェットが表示されたいサイズを `InDesiredSize` に設定する。 |
| [GetDesiredSize](GetDesiredSize.md) | このウィジェットが表示されたいサイズ（`vector2`）を返す。 |
| [SetTiling](SetTiling.md) | 画像が割り当て領域より小さいときのタイリング方法を、水平・垂直それぞれ設定する。 |
| [GetTiling](GetTiling.md) | 水平・垂直それぞれの `image_tiling` を組にして返す。 |

## 実機での挙動
- v44.00: `既定の読み返し → SetDesiredSize(400, 400)・SetTint(赤)・SetTiling(Repeat, Stretch) → 読み返し → SetDesiredSize(-10, 0) → 読み返し` → `default size=(32.000000,32.000000) tint=(1.000018,0.999926,0.999927) tiling=Stretch/Stretch | set size=(400.000000,400.000000) tint=(0.439638,0.089699,0.017510) tiling=Repeat/Stretch | sizeNeg size=(-10.000000,0.000000) tint=(0.439638,0.089699,0.017510) tiling=Repeat/Stretch`
