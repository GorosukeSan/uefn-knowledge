# text_base

> 要約: テキスト系ウィジェットの抽象基底クラス。テキスト・色・サイズ・不透明度・揃え・はみ出し方の初期値を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Base widget for text widget.
text_base<native><public> := class<abstract>(widget):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultText` | `DefaultText<native><localizes><public>:message = external {}` | The text to display to the user. Used only during initialization of the widget and not modified by SetText. |
| `DefaultTextColor` | `DefaultTextColor<native><public>:color = external {}` | The color of the displayed text. Used only during initialization of the widget and not modified by SetTextColor. |
| `DefaultTextSize` | `DefaultTextSize<native><public>:float = external {}` | The size of the displayed text. Used only during initialization of the widget and not modified by SetTextSize. |
| `DefaultTextOpacity` | `DefaultTextOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}` | The opacity of the displayed text. Used only during initialization of the widget and not modified by SetTextOpacity. |
| `DefaultJustification` | `DefaultJustification<native><public>:text_justification = external {}` | The justification to display to the user. Used only during initialization of the widget and not modified by SetJustification. |
| `DefaultOverflowPolicy` | `DefaultOverflowPolicy<native><public>:text_overflow_policy = external {}` | The policy that determine what happens when the text is longer than its allowed length. Used only during initialization of the widget and not modified by SetOve |
| `AutoWrap` | `var AutoWrap<public>:logic = external {}` | Whether the text should be automatically wrapped. |
| `WrapWidth` | `var WrapWidth<public>:float = external {}` | Whether text wraps onto a new line when it's length exceeds this width; if this value is zero or negative, no wrapping occurs. |
| `WrappingPolicy` | `var WrappingPolicy<public>:text_wrapping_policy = external {}` | The wrapping policy to determine where the line can be broken. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetText](SetText.md) | Sets the text displayed in the widget. |
| [GetText](GetText.md) | Gets the text currently in the widget. |
| [SetJustification](SetJustification.md) | Sets the text justification in the widget. |
| [GetJustification](GetJustification.md) | Gets the text justification in the widget. |
| [SetOverflowPolicy](SetOverflowPolicy.md) | Sets the policy that determine what happens when the text is longer than its allowed length. |
| [GetOverflowPolicy](GetOverflowPolicy.md) | Gets the policy that determine what happens when the text is longer than its allowed length. |
| [SetTextColor](SetTextColor.md) | Sets the color of the displayed text. |
| [GetTextColor](GetTextColor.md) | Gets the color of the displayed text. |
| [SetTextSize](SetTextSize.md) | Sets the size of the displayed text. |
| [GetTextSize](GetTextSize.md) | Gets the size of the displayed text. |
| [SetTextOpacity](SetTextOpacity.md) | Sets the opacity of the displayed text. |
| [GetTextOpacity](GetTextOpacity.md) | Gets the opacity of the displayed text. |
