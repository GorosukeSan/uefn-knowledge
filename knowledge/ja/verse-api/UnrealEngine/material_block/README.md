# material_block

> 要約: マテリアルを表示するウィジェット。画像・ティント・希望サイズの初期値を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# A widget to display a material.
material_block<native><public> := class(widget):
    # The image to render. Used only during initialization of the widget and not modified by SetImage.
    DefaultImage<native><public>:material

    # Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint.
    DefaultTint<native><public>:color = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Sets the image to render.
    SetImage<native><public>(InImage:material):void

    # Gets the image to render.
    GetImage<native><public>():material

    # Sets the tint applied to the image.
    SetTint<native><public>(InColor:color):void

    # Gets the tint applied to the image.
    GetTint<native><public>():color

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultImage` | `DefaultImage<native><public>:material` | 描画する画像。ウィジェットの初期化時にだけ使われ、SetImage では書き換わらない。 |
| `DefaultTint` | `DefaultTint<native><public>:color = external {}` | 画像にかける色味（tint）。ウィジェットの初期化時にだけ使われ、SetTint では書き換わらない。 |
| `DefaultDesiredSize` | `DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | このウィジェットが表示したい大きさ。ウィジェットの初期化時にだけ使われ、SetDesiredSize では書き換わらない。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetImage](SetImage.md) | 描画する画像を設定する。 |
| [GetImage](GetImage.md) | 描画する画像（`material`）を返す。 |
| [SetTint](SetTint.md) | 画像にかけるティントを設定する。 |
| [GetTint](GetTint.md) | 画像にかけられているティント（`color`）を返す。 |
| [SetDesiredSize](SetDesiredSize.md) | ウィジェットが表示されたいサイズを設定する。 |
| [GetDesiredSize](GetDesiredSize.md) | ウィジェットが表示されたいサイズを返す。 |
