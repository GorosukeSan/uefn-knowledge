# text_button_base
> 要約: `button_loud`・`button_regular`・`button_quiet`の元になる型です。文字の付いた普通のボタンの使い方は、3つともここにある関数で済みます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 使いどころ
この型そのものは作れず、継承もできません（`<abstract><epic_internal>`）。画面に出すときは、3つのどれかを作ります。使える関数は同じで、違うのは見た目の強さです。一番押してほしいボタンを`button_loud`、「やめる」のような控えめな物を`button_quiet`にすると、並べたときに区別が付きます。

絵を入れたり、形から自分で決めたりしたい場合は[button](../../UnrealEngine/button/README.md)です。

## 使い方
押した人の画面の中央に「買う」「やめる」を出し、「買う」のときだけアイテムを渡す例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

BuyText<localizes>:message = "買う"
CancelText<localizes>:message = "やめる"

confirm_device := class(creative_device):

    @editable
    ShopButton:button_device = button_device{}

    @editable
    ItemGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        ShopButton.InteractedWithEvent.Subscribe(OnShop)

    OnShop(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{RunShop(Agent, PlayerUI)}

    RunShop(Agent:agent, PlayerUI:player_ui)<suspends>:void =
        Confirmed := ConfirmPurchase(PlayerUI)
        if (Confirmed?):
            ItemGranter.GrantItem(Agent)

    # 「買う」が押されたら true
    ConfirmPurchase(PlayerUI:player_ui)<suspends>:logic =
        BuyButton := button_loud{DefaultText := BuyText}
        CancelButton := button_quiet{DefaultText := CancelText}
        Screen := MakeScreen(BuyButton, CancelButton)
        PlayerUI.AddWidget(Screen, player_ui_slot{InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Screen)
        PlayerUI.SetFocus(CancelButton)
        race:
            block:
                BuyButton.OnClick().Await()
                true
            block:
                CancelButton.OnClick().Await()
                false

    # 縦に並べて、画面の中央に置く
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

`OnClick()`には括弧が要ります。イベントそのものではなく、イベントを返す関数だからです。`race`で待っているので、片方が押されると、もう片方の待ちは自動で終わります。`Cancel()`を呼ぶ必要はありません。

画面を出したままにして何度も押させるなら、`OnClick().Subscribe(関数)`で受けます。戻り値の`cancelable`は、画面を外すときに`Cancel()`してください。

## 動きと注意点
- `SetText`は、画面に出す前でも後でも効きます。「準備する」を「準備を取り消す」に変えるような切り替えは、ボタンを作り直さずに済みます。
- `GetText()`で返るのは今出ている`string`です。文言を直しただけで判定が壊れるので、押されたボタンの見分けには使いません。
- 押せない状態にするには、[widget](../../UnrealEngine/widget/README.md)から受け継いだ`SetEnabled(false)`を使います。
- `TriggeringInputAction`に入力アクションを入れると、キーでも押せます。そのMappingを`AddInputMapping`しておく必要があります（[メニュー表示中の入力](../../../uefn/03_UI_Presentation/MenuInputMapping.md)の8）。

## 宣言
```verse
# Button with text message common base class. Displays a button with a custom message string.
text_button_base<native><public> := class<abstract><epic_internal>(widget):
    # The text to display to the user. Used only during initialization of the widget and not modified by SetText.
    DefaultText<localizes><native><public>:message = external {}

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    # Sets the text displayed in the widget.
    SetText<native><public>(InText:message):void

    # Gets the text currently in the widget.
    GetText<native><public>():string

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DefaultText` | `message` | 作るときの文字。`SetText`では変わらない。 |
| `TriggeringInputAction` | `?input_action(logic)` | このボタンを押したことにする入力アクション。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnClick` | 押されたときに届くイベントを返す。 |
| `SetText` | 文字を変える。 |
| `GetText` | 今の文字を`string`で返す。 |

## 関連
- [会話ウィンドウのサンプル](../../../uefn/06_Samples/DialogBox.md)
- [player_ui（メニューを出して閉じる）](../../UnrealEngine/player_ui/README.md)
