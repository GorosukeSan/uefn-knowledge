# color_block

> 要約: 単色を表示するウィジェット。色・不透明度・希望サイズの初期値を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# A solid color widget.
color_block<native><public> := class<final>(widget):
    # The color of the widget. Used only during initialization of the widget and not modified by SetColor.
    DefaultColor<native><public>:color = external {}

    # The opacity of the widget. Used only during initialization of the widget and not modified by SetOpacity.
    DefaultOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Sets the widget's color.
    SetColor<native><public>(InColor:color):void

    # Gets the widget's color.
    GetColor<native><public>():color

    # Sets the widgets's opacity.
    SetOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the widget's opacity.
    GetOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultColor` | `DefaultColor<native><public>:color = external {}` | The color of the widget. Used only during initialization of the widget and not modified by SetColor. |
| `DefaultOpacity` | `DefaultOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}` | The opacity of the widget. Used only during initialization of the widget and not modified by SetOpacity. |
| `DefaultDesiredSize` | `DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetColor](SetColor.md) | Sets the widget's color. |
| [GetColor](GetColor.md) | Gets the widget's color. |
| [SetOpacity](SetOpacity.md) | Sets the widgets's opacity. |
| [GetOpacity](GetOpacity.md) | Gets the widget's opacity. |
| [SetDesiredSize](SetDesiredSize.md) | Sets the size this widget desired to be displayed in. |
| [GetDesiredSize](GetDesiredSize.md) | Gets the size this widget desired to be displayed in. |

## 仕様（宣言）
- 実機の既定値: 色は白（ACES で約 (1.0, 1.0, 1.0)）、不透明度は 1.0、希望サイズは (32.0, 32.0)。
- `color` は `/Verse.org/Colors` の型で、ACES 2065-1 色空間の線形 RGB（digest）。`NamedColors.Red` や sRGB で作った色を設定して読み戻すと、見慣れた 0〜1 の値ではなく ACES に変換された値が返る（実機）。
