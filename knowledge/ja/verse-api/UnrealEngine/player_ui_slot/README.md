# player_ui_slot

> 要約: ウィジェットを画面へ出すときの設定です。ほかの画面との前後と、出している間の入力をウィジェットが受けるかどうかを決めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
`PlayerUI.AddWidget(Widget, player_ui_slot{…})`の2つ目に渡します。点数のように見せるだけの物を1枚出すなら、省いて構いません。

書くのは、ボタンを押してもらう画面を出すときと、ほかのウィジェットより手前に出したいときです。

## 使い方
「閉じる」を押すまで操作を受け取る、お知らせの画面です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

CloseText<localizes>:message = "閉じる"

notice_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnOpen)

    # 人ごとに別々に開くので、ほかの人が閉じるのを待たせない
    OnOpen(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowNotice(PlayerUI)}

    ShowNotice(PlayerUI:player_ui)<suspends>:void =
        CloseButton := button_loud{DefaultText := CloseText}
        Screen := MakeScreen(CloseButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{ZOrder := 100, InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        PlayerUI.SetFocus(CloseButton)
        CloseButton.OnClick().Await()

    MakeScreen(CloseButton:button_loud):canvas =
        Center := vector2{X := 0.5, Y := 0.5}
        ButtonSlot := canvas_slot:
            Anchors := anchors{Minimum := Center, Maximum := Center}
            Alignment := Center
            Widget := CloseButton
        canvas{Slots := array{ButtonSlot}}
```

`InputMode`を`All`にすると、マウスやパッドの操作がこの画面へ届き、ボタンを押せるようになります。出したあとに`SetFocus`で最初のボタンを選んでおくと、パッドでもそのまま押せます。

閉じるときの`RemoveWidget`は`defer`に書いています。外し忘れると、画面が残るだけでなく、キャラクターも動かせないままになります。

## 動きと注意点
- `ZOrder`は、そのプレイヤーの画面に出ているウィジェットどうしの前後で、大きい方が手前です。`canvas`の中の子どうしの前後は[canvas_slot](../canvas_slot/README.md)の`ZOrder`で決めます。
- 数字は、点数の表示を0、メニューを100、割り込みのお知らせを1000のように、種類ごとに間を空けて決めておくと、後から足しやすくなります。
- 入力を受ける画面を何枚も重ねると、どれが操作を受けているのか分かりにくくなります。確認のウィンドウは、メニューと同じ`canvas`の中で手前に出すと1枚で済みます（[重ね方](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)）。

## 宣言
```verse
# `widget` creation configuration options.
player_ui_slot<native><public> := struct:
    # Controls `widget` rendering order. Greater values will be draw in front of lesser values.
    ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}

    # Controls `widget` input event consumption.
    InputMode<native><public>:ui_input_mode = external {}
```

## 関連
- [player_ui](../player_ui/README.md)
- [ui_input_mode](../ui_input_mode/README.md)
