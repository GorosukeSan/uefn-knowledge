# billboard_device

> 要約: 島の中の看板に、好きな文を出すデバイスです。遊んでいる途中で書き換えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
部屋の名前、今の最高記録、残り人数のように、その場所を見た人全員に同じ文を見せたいときに使います。1人の画面だけに出すなら[hud_message_device](../hud_message_device/README.md)、ボタンや絵も並べたいなら[ワールドに置くウィジェット](../../../uefn/03_UI_Presentation/WorldSpaceWidgets.md)が向いています。

## 使い方
`SetText`で文を入れ、`UpdateDisplay`で表示に反映します。次の例は、ゴールした回数を看板に出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

goal_board_device := class(creative_device):

    @editable
    Goal:trigger_device = trigger_device{}

    @editable
    Board:billboard_device = billboard_device{}

    CountText<localizes>(Count:int):message = "ゴール {Count} 回"

    OnBegin<override>()<suspends>:void =
        var Count:int = 0
        loop:
            Board.SetText(CountText(Count))
            Board.UpdateDisplay()
            Goal.TriggeredEvent.Await()
            set Count += 1
```

渡すのは`string`ではなく`message`です。数字や名前を混ぜるときは、`CountText`のように引数を取る`<localizes>`の関数を用意します。

`HideText`は文だけを隠します。看板ごと消したいときは、`SetShowBorder(false)`で枠も消します。枠を消すと当たり判定も無くなるので、足場や壁の代わりにしている看板では気をつけてください。

## 動きと注意点
- 文字の大きさは8〜24です。v44.00では、48を渡すと24、負の数を渡すと8になりました。
- 置いたままの看板は、文字の大きさが12、枠は無しでした（v44.00）。

## 宣言
```verse
# Used to display custom text messages on a billboard.
billboard_device<public> := class<concrete><final>(creative_device_base):
    # Shows the billboard text.
    ShowText<public>():void = external {}

    # Hides the billboard text.
    HideText<public>():void = external {}

    # Updates the device display to show the current *Text*.
    UpdateDisplay<public>():void = external {}

    # Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
    SetShowBorder<public>(Show:logic):void = external {}

    # Returns `true` if the device border is enabled.
    GetShowBorder<public>()<transacts>:logic = external {}

    # Sets the device *Text*.
    SetText<public>(Text:message):void = external {}

    # Sets the *Text Size* of the device *Text*. Clamped to range [8, 24].
    SetTextSize<public>(Size:int):void = external {}

    # Returns the *Text Size* of the device *Text*.
    GetTextSize<public>()<transacts>:int = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetText` | 出す文を設定する。 |
| `UpdateDisplay` | 今の文を看板に反映する。 |
| `ShowText` | 文を出す。 |
| `HideText` | 文を隠す。 |
| `SetTextSize` | 文字の大きさを設定する（8〜24に丸められる）。 |
| `GetTextSize` | 文字の大きさを返す。 |
| `SetShowBorder` | 枠を出すかを設定する。当たり判定の有無も一緒に変わる。 |
| `GetShowBorder` | 枠を出していれば`true`を返す。 |

## 関連
- [ワールドに置くウィジェット](../../../uefn/03_UI_Presentation/WorldSpaceWidgets.md)
- [背景の名前を看板に出す課題（learn.gorosuke.net）](https://learn.gorosuke.net/gorosuke-juku/array/background-switch/)
