# message

> 要約: 画面に出す文章の型です。遊ぶ人の言語に合わせて訳が選ばれます。`<localizes>`を付けた定義で作り、テキストの部品やHUDの表示へ渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
プレイヤーに見せる文は`message`、コードの中だけで使う文字は`string`、と分けます。`text_block`や`hud_message_device`の`Show`のように、画面へ出すAPIは`message`を受け取ります。

`string`のまま`message`の引数へ渡すことはできません。逆に、`message`の中身を`string`へ取り出す方法も、ふつうの表示では要りません。

## 使い方
点数によって文を変えて、画面に出すデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

GoalReachedText<localizes>:message = "目標達成"
PointsLeftText<localizes>(Points:int):message = "あと{Points}点"

goal_text_device := class(creative_device):

    @editable
    ScoreButton:button_device = button_device{}

    @editable
    Hud:hud_message_device = hud_message_device{}

    @editable
    GoalPoints:int = 10

    var Points:int = 0

    OnBegin<override>()<suspends>:void =
        ScoreButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        set Points += 1
        Text := if (Points >= GoalPoints) then GoalReachedText else PointsLeftText(GoalPoints - Points)
        Hud.Show(Agent, Text)
```

文ごとに1つずつ定義し、変わる所だけを引数にします。引数に使えるのは`string`・`int`・`float`です。「残り」と「点」を別々に作ってつなぐと、言語によって語順が変わるときに訳せなくなるので、1つの文として書いてください。

`"{Text}"`だけの何でも通す定義を作ると、どんな文字列でも表示できます。ただ、その文は翻訳の対象になりません。

## 動きと注意点
- 引数付きの定義は、失敗コンテキストの中では呼べません（エラー3512）。`if`の条件ではなく、`then`の側か、その前の行で作ります。
- `int`の引数は、`1,000`のように桁の区切りが付きます。年やIDのように区切りたくない数は、`"{Year}"`で`string`にしてから渡します。
- 定義には型の`:message`を必ず書き、右側は文字列そのものにします。`"A" + "B"`のような式は書けません。
- 波かっこに引数と違う名前を書いても、エラーにならず、そのまま文字として出ます。
- `@editable`で編集したい場合は、初期値に引数の無い定義を入れます。
- 複数の`message`を区切りでつなぐときは`Join(Messages, Separator)`を使います。

## 宣言
```verse
@ignore_constructor_access_specifier
# A localizable text message.
message<native><public> := class<epic_internal>:
```

## 関連
- [localizes（定義の書き方）](../../../verse-language/localizes.md)
- [メッセージの作り方と制約](../../../uefn/01_VerseLanguage/LocalizedMessages.md)
- [learn: message型](https://learn.gorosuke.net/verse-docs/type/message/)
