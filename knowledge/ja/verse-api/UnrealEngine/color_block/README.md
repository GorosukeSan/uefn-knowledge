# color_block

> 要約: 単色を表示するウィジェット。色・不透明度・希望サイズの初期値を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A solid color widget.
color_block<native><public> := class<final>(widget):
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
