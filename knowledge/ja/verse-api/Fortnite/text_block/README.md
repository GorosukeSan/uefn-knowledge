# text_block

> 要約: ユーザーにテキストを表示するテキストブロックウィジェット（`text_base` を継承）。影の向き・色・不透明度の初期値を指定するフィールドを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Text block widget. Displays text to the user.
text_block<native><public> := class<final>(text_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultShadowOffset` | `DefaultShadowOffset<native><public>:?(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | The direction the shadow is cast. Used only during initialization of the widget and not modified by SetShadowOffset. |
| `DefaultShadowColor` | `DefaultShadowColor<native><public>:color = external {}` | The color of the shadow. Used only during initialization of the widget and not modified by SetShadowColor. |
| `DefaultShadowOpacity` | `DefaultShadowOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}` | The opacity of the shadow. Used only during initialization of the widget and not modified by SetShadowOpacity. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetShadowOffset](SetShadowOffset.md) | Sets the direction the shadow is cast. |
| [GetShadowOffset](GetShadowOffset.md) | Gets the direction the shadow is cast. |
| [SetShadowColor](SetShadowColor.md) | Sets the color of the shadow. |
| [GetShadowColor](GetShadowColor.md) | Gets the color of the shadow. |
| [SetShadowOpacity](SetShadowOpacity.md) | Sets the opacity of the shadow. |
| [GetShadowOpacity](GetShadowOpacity.md) | Gets the opacity of the shadow. |
