# widget_message
> 要約: UIのイベントが渡してくる値です。操作した人（`Player`）と、操作された部品（`Source`）が入っています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
`button.OnClick()`や`slider_regular.OnValueChanged()`をサブスクライブした関数の引数になります。サブスクライブではなく`Await()`で待った場合も、戻り値として受け取れます。

`Player`は、同じ画面を全員に出しているときに役立ちます。押した人だけに買い物をさせたり、押した人の画面だけを閉じたりできます。

`Source`の型は`widget`なので、そのままでは「どのボタンか」を番号や値段として取り出せません。ボタンが並ぶ画面では、ボタンごとに番号や値段を持つクラスを作り、そのクラスの関数をサブスクライブする形が書きやすいです。

## 使い方
押した人の点だけを増やす例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

click_score := class:
    var Scores:[player]int = map{}

    # 画面を出すときに、人数分のボタンへ呼ぶ
    Watch(Button:button_loud):cancelable =
        Button.OnClick().Subscribe(OnClicked)

    OnClicked(Message:widget_message):void =
        Current := Scores[Message.Player] or 0
        if (set Scores[Message.Player] = Current + 1) {}
```

## 宣言
```verse
# Parameters for `event`s signalled by a `widget`.
widget_message<native><public> := struct:
    # The `player` that triggered the `event`.
    Player<native><public>:player

    # The `widget` that triggered the `event`.
    Source<native><public>:widget
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Player` | `player` | 操作した人。 |
| `Source` | `widget` | 操作された部品。 |

## 関連
- [選択肢のメニュー](../../../uefn/06_Samples/ChoiceMenu.md)
