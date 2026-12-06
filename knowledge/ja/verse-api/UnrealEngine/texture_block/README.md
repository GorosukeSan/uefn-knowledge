# texture_block

> 要約: テクスチャを表示するウィジェット。画像・ティント・希望サイズ・タイリングの初期値を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A widget to display a texture.
texture_block<native><public> := class(widget):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultImage` | `DefaultImage<native><public>:texture` | The image to render. Used only during initialization of the widget and not modified by SetImage. |
| `DefaultTint` | `DefaultTint<native><public>:color = external {}` | Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint. |
| `DefaultDesiredSize` | `DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize. |
| `DefaultHorizontalTiling` | `DefaultHorizontalTiling<native><public>:image_tiling = external {}` | The horizontal tiling option. Used only during initialization of the widget and not modified by SetTiling. |
| `DefaultVerticalTiling` | `DefaultVerticalTiling<native><public>:image_tiling = external {}` | The vertical tiling option. Used only during initialization of the widget and not modified by SetTiling. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetImage](SetImage.md) | Sets the image to render. |
| [GetImage](GetImage.md) | Gets the image to render. |
| [SetTint](SetTint.md) | Sets the tint applied to the image. |
| [GetTint](GetTint.md) | Gets the tint applied to the image. |
| [SetDesiredSize](SetDesiredSize.md) | Sets the size this widget desired to be displayed in. |
| [GetDesiredSize](GetDesiredSize.md) | Gets the size this widget desired to be displayed in. |
| [SetTiling](SetTiling.md) | Sets the tiling option when the image is smaller than the allocated size. |
| [GetTiling](GetTiling.md) | Gets the tiling option. |
