# text_base
> 要約: [text_block](../../Fortnite/text_block/README.md)の元になる型で、文字・色・大きさ・折り返しの設定がここにまとまっています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
この型そのものは作れません。画面に出すときは`text_block`を作り、ここにあるフィールドと関数を`text_block`からそのまま使います。

自分で書く場面があるとすれば、「文字の部品なら何でも受け取る関数」の引数の型です。

## 使い方
作るときの値は`Default…`のフィールド、作った後の変更は`Set…`の関数です。`AutoWrap`・`WrapWidth`・`WrappingPolicy`だけは`var`なので、`set`で変えます。

次の例は、残り時間の文字を受け取って、残り10秒から目立たせるクラスです。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

SecondsText<localizes>(Seconds:int):message = "残り {Seconds} 秒"

countdown_label := class:
    # text_block を渡して作る
    Label:text_base
    HurrySeconds:int = 10

    # 1秒ごとに呼ぶ
    Refresh(Seconds:int):void =
        Label.SetText(SecondsText(Seconds))
        if (Seconds <= HurrySeconds):
            Label.SetTextColor(NamedColors.Orange)
            Label.SetTextSize(56.0)
        else:
            Label.SetTextColor(NamedColors.White)
            Label.SetTextSize(36.0)
```

`SetText`に渡せるのは`message`だけなので、数を入れたい文は`<localizes>`の関数で作ります（[文字の翻訳と組み立て](../../../uefn/03_UI_Presentation/UITextLocalization.md)）。

## 動きと注意点
### 何も書かないときの値
文字は空、色は黒、大きさは32、不透明度は1.0、揃えは`Left`、はみ出しは`Clip`です（v44.00）。黒い文字は暗い場面で見えないので、色は毎回書いておきます。

### 大きさは丸められない
`SetTextSize`は、0や負の数、`NaN`でもそのまま受け取ります（v44.00）。画面からの距離などで大きさを計算するなら、渡す前に`Clamp`で範囲に収めてください。

### 右寄せと省略が見た目に出ないことがある
v44.00では、幅600の枠で`Right`にしても文字は左のままで、幅200の枠で`Ellipsis`にしても「…」にならずはみ出しました。右に寄せたいときは、入れる側のslotの`HorizontalAlignment`で寄せます。`canvas_slot`に直接入れた文字なら、`Alignment`と`Anchors`で寄せます。

### 読み戻した値で判断しない
`GetTextColor`は、色を別の基準（ACES 2065-1）に直した値を返します。`NamedColors.Green`で作った文字を読むと、約(0.08, 0.18, 0.02)でした。`GetJustification`も、`InvariantRight`を設定すると`Right`を返します。色や揃えで状態を見分けず、元になった値を自分で持っておきます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DefaultText` | `message` | 作るときの文字。デフォルトは空。 |
| `DefaultTextColor` | `color` | 作るときの色。デフォルトは黒。 |
| `DefaultTextSize` | `float` | 作るときの大きさ。デフォルトは32。 |
| `DefaultTextOpacity` | `type {_X:float where 0.000000 <= _X, _X <= 1.000000}` | 作るときの不透明度。0.0で透明、1.0（デフォルト）で不透明。 |
| `DefaultJustification` | `text_justification` | 作るときの行の揃え（[text_justification](../text_justification/README.md)）。デフォルトは`Left`。 |
| `DefaultOverflowPolicy` | `text_overflow_policy` | 作るときの、はみ出した文字の扱い（[text_overflow_policy](../text_overflow_policy/README.md)）。デフォルトは`Clip`。 |
| `AutoWrap` | `logic` | `true`なら、枠の幅で自動的に折り返す。 |
| `WrapWidth` | `float` | この幅（px）を超えたら折り返す。0以下なら効かない。 |
| `WrappingPolicy` | `text_wrapping_policy` | 折り返してよい場所の決め方（[text_wrapping_policy](../text_wrapping_policy/README.md)）。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetText` | 文字を変える。画面に足す前でも効く。 |
| `GetText` | 今の文字を`string`で返す。 |
| `SetTextColor` | 色を変える。 |
| `GetTextColor` | 色をACES 2065-1の値で返す。 |
| `SetTextSize` | 大きさを変える。値は丸められない。 |
| `GetTextSize` | 大きさを返す。 |
| `SetTextOpacity` | 不透明度（0.0〜1.0）を変える。 |
| `GetTextOpacity` | 不透明度を返す。 |
| `SetJustification` | 行の揃えを変える。 |
| `GetJustification` | 行の揃えを返す。`Invariant…`は`Left`か`Right`で返る。 |
| `SetOverflowPolicy` | はみ出した文字の扱いを変える。 |
| `GetOverflowPolicy` | はみ出した文字の扱いを返す。 |

## 関連
- [text_block（画面に出す例と影）](../../Fortnite/text_block/README.md)
- [残り時間のHUD](../../../uefn/06_Samples/CountdownHud.md)
