# texture_block

> Summary: A widget to display a texture.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A widget to display a texture.
texture_block<native><public> := class(widget):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultImage` | `DefaultImage<native><public>:texture` | The image to render. Used only during initialization of the widget and not modified by SetImage. |
| `DefaultTint` | `DefaultTint<native><public>:color = external {}` | Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint. |
| `DefaultDesiredSize` | `DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize. |
| `DefaultHorizontalTiling` | `DefaultHorizontalTiling<native><public>:image_tiling = external {}` | The horizontal tiling option. Used only during initialization of the widget and not modified by SetTiling. |
| `DefaultVerticalTiling` | `DefaultVerticalTiling<native><public>:image_tiling = external {}` | The vertical tiling option. Used only during initialization of the widget and not modified by SetTiling. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetImage](SetImage.md) | Sets the image to render. |
| [GetImage](GetImage.md) | Gets the image to render. |
| [SetTint](SetTint.md) | Sets the tint applied to the image. |
| [GetTint](GetTint.md) | Gets the tint applied to the image. |
| [SetDesiredSize](SetDesiredSize.md) | Sets the size this widget desired to be displayed in. |
| [GetDesiredSize](GetDesiredSize.md) | Gets the size this widget desired to be displayed in. |
| [SetTiling](SetTiling.md) | Sets the tiling option when the image is smaller than the allocated size. |
| [GetTiling](GetTiling.md) | Gets the tiling option. |
