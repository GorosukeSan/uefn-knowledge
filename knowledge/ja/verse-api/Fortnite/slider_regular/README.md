# slider_regular
> 要約: つまみを動かして数を選ばせる部品です。今の値が横に数字で出ます。音量、制限時間、人数のような設定画面に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 使いどころ
幅のある数から選ばせるときに使います。「やさしい・ふつう・むずかしい」のように選択肢が決まっているなら、ボタンを並べる方が選びやすいです。残り体力のような見せるだけの棒は、[color_block](../../UnrealEngine/color_block/README.md)で作ります。

## 使い方
画面の中央にスライダーを出して分数を選んでもらい、「決定」でタイマーの長さに入れる例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

DecideText<localizes>:message = "決定"

timer_setting_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    RoundTimer:timer_device = timer_device{}

    var Minutes:int = 3

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnOpen)

    OnOpen(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{RunSetting(PlayerUI)}

    RunSetting(PlayerUI:player_ui)<suspends>:void =
        MinuteSlider := slider_regular:
            DefaultMinValue := 1.0
            DefaultMaxValue := 10.0
            DefaultStepSize := 1.0
            DefaultValue := Minutes * 1.0
        DecideButton := button_loud{DefaultText := DecideText}
        Screen := MakeScreen(MinuteSlider, DecideButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        PlayerUI.SetFocus(MinuteSlider)
        DecideButton.OnClick().Await()
        Picked := MinuteSlider.GetValue()
        if (NewMinutes := Round[Picked]):
            set Minutes = NewMinutes
            RoundTimer.SetMaxDuration(NewMinutes * 60.0)

    MakeScreen(Top:widget, Bottom:widget):canvas =
        Menu := stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := Top, Padding := margin{Bottom := 16.0}}
                stack_box_slot{Widget := Bottom}
        Center := vector2{X := 0.5, Y := 0.5}
        MenuSlot := canvas_slot:
            Anchors := anchors{Minimum := Center, Maximum := Center}
            Alignment := Center
            Widget := Menu
        canvas{Slots := array{MenuSlot}}
```

値は、「決定」が押されてから`GetValue()`で読みます。動かすたびに`Minutes`へ入れると、2人が同時に開いたときに、相手の選びかけの値が混ざります。`GetValue()`は`if`の条件の中では呼べない（エラー3512）ので、先に変数で受けています。

動かしている途中の値も使いたいときは、`OnValueChanged`をサブスクライブします。渡されるのは操作した人と部品で、新しい値は入っていないので、届いたら`GetValue()`で読みます。

`DefaultStepSize`は、コントローラーやキーボードで動かすときの1回分です。マウスで動かすときの刻みではないので、整数や5刻みで使いたい値は、受け取った側で丸めます。

## 動きと注意点
- 何も書かないと、0.0〜1.0の範囲、刻み0.01で、つまみは1.0から始まります（v44.00）。
- `SetValue`は範囲の外の値を端に収めます。0〜10のスライダーに50を渡すと10になりました（v43.12）。刻みには合わせないので、刻み2で3.3を渡すと3.3のままです（v44.00）。
- コードから`SetValue`しても、`OnValueChanged`は届きませんでした（v44.00）。「初期値に戻す」のような処理では、値を変えた後に自分で反映の関数を呼びます。
- 範囲を後から変えても、今の値は収め直されません。値が8のときに最大を5にしても、`GetValue()`は8のままでした（v44.00）。`SetMaxValue`や`SetMinValue`の後に`SetValue(GetValue())`を呼んで、範囲に収めてください。
- 最小を今の最大より大きくすると、最大も同じ値に上がります。刻みに負の数を渡すと0になりました（v44.00）。

## 宣言
```verse
# Slider with a text value. Displays a slider, its progress bar and value.
slider_regular<native><public> := class<final>(widget):
    # The value to display to the user. Used only during initialization of the widget and not modified by SetValue.
    DefaultValue<native><public>:float = external {}

    # The minimum value that the slider can haver. Used only during initialization of the widget and not modified by SetMinValue.
    DefaultMinValue<native><public>:float = external {}

    # The maximum value that the slider can haver. Used only during initialization of the widget and not modified by SetMaxValue.
    DefaultMaxValue<native><public>:float = external {}

    # The amount to adjust the value by, when using a controller or keyboard. Used only during initialization of the widget and not modified by SetStepSize.
    DefaultStepSize<native><public>:float = external {}

    # Sets the value of the slider, will clamp the value to be within the sliders minimum and maximum value.
    SetValue<native><public>(InValue:float):void

    # Gets the value of the slider.
    GetValue<native><public>():float

    # Sets the minimum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
    SetMinValue<native><public>(InMinValue:float):void

    # Gets the minimum value of the slider.
    GetMinValue<native><public>():float

    # Sets the maximum value of the slider, will enforce that the sliders maximum value is always larger than or equal to the minimum value.
    SetMaxValue<native><public>(InMaxValue:float):void

    # Gets the maximum value of the slider.
    GetMaxValue<native><public>():float

    # Sets the amount to adjust the value by, when using a controller or keyboard.
    SetStepSize<native><public>(InValue:float):void

    # Gets the amount to adjust the value by.
    GetStepSize<native><public>():float

    # Subscribable event that fires when the value of the slider has changed.
    OnValueChanged<public>():listenable(widget_message) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DefaultValue` | `float` | 作るときの値。デフォルトは1.0。 |
| `DefaultMinValue` | `float` | 作るときの最小値。デフォルトは0.0。 |
| `DefaultMaxValue` | `float` | 作るときの最大値。デフォルトは1.0。 |
| `DefaultStepSize` | `float` | 作るときの刻み。デフォルトは0.01。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnValueChanged` | つまみが動かされたときに届くイベントを返す。 |
| `SetValue` | 値を変える。範囲の外なら端に収める。 |
| `GetValue` | 今の値を返す。 |
| `SetMinValue`、`SetMaxValue` | 範囲の端を変える。最大は、いつも最小以上に保たれる。 |
| `GetMinValue`、`GetMaxValue` | 範囲の端を返す。 |
| `SetStepSize` | コントローラーやキーボードで動かす1回分を変える。 |
| `GetStepSize` | 1回分の量を返す。 |

## 関連
- [player_ui](../../UnrealEngine/player_ui/README.md)
- [WBPを使わないUI](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
