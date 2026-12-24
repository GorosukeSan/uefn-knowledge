# text_base

> 要約: テキスト系ウィジェットの抽象基底クラス。テキスト・色・サイズ・不透明度・揃え・はみ出し方の初期値を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Base widget for text widget.
text_base<native><public> := class<abstract>(widget):
    # The text to display to the user. Used only during initialization of the widget and not modified by SetText.
    DefaultText<native><localizes><public>:message = external {}

    # The color of the displayed text. Used only during initialization of the widget and not modified by SetTextColor.
    DefaultTextColor<native><public>:color = external {}

    # The size of the displayed text. Used only during initialization of the widget and not modified by SetTextSize.
    DefaultTextSize<native><public>:float = external {}

    # The opacity of the displayed text. Used only during initialization of the widget and not modified by SetTextOpacity.
    DefaultTextOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # The justification to display to the user. Used only during initialization of the widget and not modified by SetJustification.
    DefaultJustification<native><public>:text_justification = external {}

    # The policy that determine what happens when the text is longer than its allowed length.
    # Used only during initialization of the widget and not modified by SetOverflowPolicy.
    DefaultOverflowPolicy<native><public>:text_overflow_policy = external {}

    # Whether the text should be automatically wrapped.
    var AutoWrap<public>:logic = external {}

    # Whether text wraps onto a new line when it's length exceeds this width; if this value is zero or negative, no wrapping occurs.
    var WrapWidth<public>:float = external {}

    # The wrapping policy to determine where the line can be broken.
    var WrappingPolicy<public>:text_wrapping_policy = external {}

    # Sets the text displayed in the widget.
    SetText<native><public>(InText:message):void

    # Gets the text currently in the widget.
    GetText<native><public>():string

    # Sets the text justification in the widget.
    SetJustification<native><public>(InJustification:text_justification):void

    # Gets the text justification in the widget.
    GetJustification<native><public>():text_justification

    # Sets the policy that determine what happens when the text is longer than its allowed length.
    SetOverflowPolicy<native><public>(InOverflowPolicy:text_overflow_policy):void

    # Gets the policy that determine what happens when the text is longer than its allowed length.
    GetOverflowPolicy<native><public>():text_overflow_policy

    # Sets the color of the displayed text.
    SetTextColor<native><public>(InColor:color):void

    # Gets the color of the displayed text.
    GetTextColor<native><public>():color

    # Sets the size of the displayed text.
    SetTextSize<native><public>(InSize:float):void

    # Gets the size of the displayed text.
    GetTextSize<native><public>():float

    # Sets the opacity of the displayed text.
    SetTextOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the opacity of the displayed text.
    GetTextOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultText` | `DefaultText<native><localizes><public>:message = external {}` | ユーザーに表示するテキスト。ウィジェットの初期化時にのみ使われ、SetText では変更されない。 |
| `DefaultTextColor` | `DefaultTextColor<native><public>:color = external {}` | 表示する文字の色。ウィジェットの初期化時にだけ使われ、SetTextColor では書き換わらない。 |
| `DefaultTextSize` | `DefaultTextSize<native><public>:float = external {}` | 表示する文字の大きさ。ウィジェットの初期化時にだけ使われ、SetTextSize では書き換わらない。 |
| `DefaultTextOpacity` | `DefaultTextOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}` | 表示する文字の不透明度。ウィジェットの初期化時にだけ使われ、SetTextOpacity では書き換わらない。 |
| `DefaultJustification` | `DefaultJustification<native><public>:text_justification = external {}` | ユーザーに表示するときの行揃え。ウィジェットの初期化時にだけ使われ、SetJustification では書き換わらない。 |
| `DefaultOverflowPolicy` | `DefaultOverflowPolicy<native><public>:text_overflow_policy = external {}` | 文字が許される長さを超えたときの扱いを決めるポリシー。ウィジェットの初期化時にだけ使われ、SetOverflowPolicy では書き換わらない。 |
| `AutoWrap` | `var AutoWrap<public>:logic = external {}` | 文字を自動で折り返すかどうか。 |
| `WrapWidth` | `var WrapWidth<public>:float = external {}` | 文字の長さがこの幅を超えると次の行に折り返す。値が 0 以下なら折り返さない。 |
| `WrappingPolicy` | `var WrappingPolicy<public>:text_wrapping_policy = external {}` | 行をどこで区切れるかを決める折り返しポリシー。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetText](SetText.md) | 表示する文字を設定する（GetText は string で返る）。 |
| [GetText](GetText.md) | 表示している文字を string で返す。 |
| [SetJustification](SetJustification.md) | 文字の揃え方を設定する。 |
| [GetJustification](GetJustification.md) | 文字の揃え方（text_justification）を返す。 |
| [SetOverflowPolicy](SetOverflowPolicy.md) | 文字があふれたときの扱いを設定する。 |
| [GetOverflowPolicy](GetOverflowPolicy.md) | 文字があふれたときの扱い（Clip / Ellipsis）を返す。 |
| [SetTextColor](SetTextColor.md) | 文字の色を設定する。 |
| [GetTextColor](GetTextColor.md) | 文字の色を返す。 |
| [SetTextSize](SetTextSize.md) | 文字の大きさを設定する。 |
| [GetTextSize](GetTextSize.md) | 文字の大きさを返す。 |
| [SetTextOpacity](SetTextOpacity.md) | 文字の不透明度を設定する。 |
| [GetTextOpacity](GetTextOpacity.md) | 文字の不透明度（0〜1）を返す。 |

## 仕様（宣言）
- 実機の既定値: 色は黒 (0, 0, 0)、サイズ 32.0、不透明度 1.0、揃えは `Left`、はみ出しは `Clip`、テキストは空。
