# button
> 要約: 中に好きな部品を1つ入れて、どこを押しても反応するボタンにします。画像のカードや、色を自分で決めたボタンを作るときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
文字だけの普通のボタンなら、`button_loud`などの[text_button_base](../../Fortnite/text_button_base/README.md)の仲間が早いです。見た目が決まっている代わりに、選ばれているときの変化も付いています。

`button`は見た目を自由に作れますが、選ばれても何も変わりません。どれを選んでいるか分かるように、`HighlightEvent`と`UnhighlightEvent`でカードの色などを自分で変えます。

## 使い方
仕掛けのボタンを押した人にカードを2枚出し、選んだ方の武器を渡す例です。選ばれているカードは金色になります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

SwordText<localizes>:message = "剣"
BowText<localizes>:message = "弓"

# カード1枚分。カードの色は Frame で変える
choice_card := class:
    Text:message
    Frame:color_block = color_block:
        DefaultColor := NamedColors.DimGray
        DefaultDesiredSize := vector2{X := 240.0, Y := 120.0}

    Make():button =
        Label := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White}
        Face := overlay:
            Slots := array:
                overlay_slot{Widget := Frame}
                overlay_slot{Widget := Label}
        button{Slot := button_slot{Widget := Face}}

weapon_choice_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    @editable
    SwordGranter:item_granter_device = item_granter_device{}

    @editable
    BowGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnOpen)

    OnOpen(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{RunChoice(Agent, PlayerUI)}

    RunChoice(Agent:agent, PlayerUI:player_ui)<suspends>:void =
        SwordCard := choice_card{Text := SwordText}
        BowCard := choice_card{Text := BowText}
        SwordButton := SwordCard.Make()
        BowButton := BowCard.Make()
        Screen := MakeScreen(SwordButton, BowButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        # 最初に選んでおくカードは、色も自分で変える
        PlayerUI.SetFocus(SwordButton)
        SwordCard.Frame.SetColor(NamedColors.Gold)
        race:
            block:
                SwordButton.OnClick().Await()
                SwordGranter.GrantItem(Agent)
            block:
                BowButton.OnClick().Await()
                BowGranter.GrantItem(Agent)
            FollowHighlight(SwordButton, SwordCard, BowCard)
            FollowHighlight(BowButton, BowCard, SwordCard)

    # 選ばれたカードを金色にし、もう片方を戻す
    FollowHighlight(Button:button, Card:choice_card, Other:choice_card)<suspends>:void =
        loop:
            Button.HighlightEvent().Await()
            Card.Frame.SetColor(NamedColors.Gold)
            Other.Frame.SetColor(NamedColors.DimGray)

    MakeScreen(Left:button, Right:button):canvas =
        Row := stack_box:
            Orientation := orientation.Horizontal
            Slots := array:
                stack_box_slot{Widget := Left, Padding := margin{Right := 24.0}}
                stack_box_slot{Widget := Right}
        Center := vector2{X := 0.5, Y := 0.5}
        RowSlot := canvas_slot:
            Anchors := anchors{Minimum := Center, Maximum := Center}
            Alignment := Center
            Widget := Row
        canvas{Slots := array{RowSlot}}
```

カードの見た目は`overlay`にまとめて、`button_slot`の`Widget`に入れています。入れられる部品は1つなので、背景と文字を重ねたいときは、このように先に入れ物へまとめます。

カードはいつもどちらか1枚が選ばれている形にしたので、`HighlightEvent`だけで足りています。カーソルが外れたときに色を戻したい画面では、`UnhighlightEvent`も同じように待ちます。

イベントは3つとも[widget_message](../widget_message/README.md)を渡します。`Player`で押した人が分かりますが、「どのカードか」は、この例のようにカードごとに待つと調べずに済みます。

## 動きと注意点
### 最初に選んでおくカード
`player_ui.SetFocus`で選んでも、`HighlightEvent`は届きませんでした（v44.00、0.2秒待った範囲）。最初のカードの色は、`SetFocus`と一緒に自分で変えておきます。

`SetFocus`だけで選んだカードは、画面から外しても`UnhighlightEvent`が届きませんでした（v44.00）。同じカードをもう一度出すなら、外すときに色を戻してください。

### 中身の入れ替え
`SetWidget`で中身を替えられます。外れた古い中身は壊れないので、別の入れ物で使えます。ただし、`Slot`は作ったときの値のままで、`SetWidget`の後に読んでも古い中身が返ります。今の中身を知りたいなら、自分で変数に持っておきます。

### キーでも押せるようにする
`TriggeringInputAction`に入力アクションを入れると、そのキーでも`OnClick`が届きます。そのアクションを含むMappingを`AddInputMapping`しておくのが条件です（[メニュー表示中の入力](../../../uefn/03_UI_Presentation/MenuInputMapping.md)の8）。

## 宣言
```verse
# Button is a container of a single child widget slot and fires the OnClick event when the button is clicked.
button<native><public> := class<final>(widget):
    # The child widget of the button. Used only during initialization of the widget and not modified by SetSlot.
    Slot<native><public>:button_slot

    # Sets the child widget slot.
    SetWidget<native><public>(InSlot:button_slot):void

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    HighlightEvent<public>():listenable(widget_message) = external {}

    UnhighlightEvent<public>():listenable(widget_message) = external {}

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Slot` | `button_slot` | 作るときの中身。`SetWidget`では変わらない。 |
| `TriggeringInputAction` | `?input_action(logic)` | このボタンを押したことにする入力アクション。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnClick` | 押されたときに届くイベントを返す。 |
| `HighlightEvent` | マウスなどが乗って、選ばれたときに届くイベントを返す。 |
| `UnhighlightEvent` | 選ばれなくなったときに届くイベントを返す。 |
| `SetWidget` | 中身を入れ替える。 |

## 関連
- [learn: 好きな見た目のボタンを作る](https://learn.gorosuke.net/verse-ui/temporary-ue-widget/custom-button/)
- [コントローラー操作](../../../uefn/03_UI_Presentation/GamepadFocusNavigation.md)
- [WBPを使わないUI](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
