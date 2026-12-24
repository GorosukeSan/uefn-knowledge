# player_ui

> 要約: プレイヤー1人の画面です。Verseで組み立てたUIは、ここに`AddWidget`して初めて見えます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
`GetPlayerUI[Player]`で受け取ります。画面は1人に1つなので、全員に見せたいときは人数分くり返し、部品もその人の分を作ります。イベントで届くのは`agent`なので、先に`player[Agent]`で確かめましょう。NPCには画面がありません。

## 使い方
次の例は、ボタンを押した人にだけメニューを出し、どちらかを選ぶと閉じます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

# ボタンを押した人だけに、「回復する・やめる」のメニューを出す
heal_menu_device := class(creative_device):
    @editable
    OpenButton:button_device = button_device{}

    @editable
    Healer:health_powerup_device = health_powerup_device{}

    HealText<localizes>:message = "回復する"
    CancelText<localizes>:message = "やめる"

    # メニューを開いている人
    var Viewers:[]player = array{}

    OnBegin<override>()<suspends>:void =
        OpenButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Player := player[Agent]
            not Viewers.Find[Player]
            PlayerUI := GetPlayerUI[Player]
        then:
            spawn{ShowMenu(Player, PlayerUI)}

    ShowMenu(Player:player, PlayerUI:player_ui)<suspends>:void =
        HealButton := button_loud{DefaultText := HealText}
        CancelButton := button_quiet{DefaultText := CancelText}
        Menu := stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := HealButton}
                stack_box_slot{Widget := CancelButton}
        Root := PlaceAtCenter(Menu)

        set Viewers += array{Player}
        PlayerUI.AddWidget(Root, player_ui_slot{ZOrder := 100, InputMode := ui_input_mode.All})
        defer:
            PlayerUI.RemoveWidget(Root)
            set Viewers = Viewers.RemoveAllElements(Player)

        # 画面に出るのを 1 フレーム待ってから、最初のボタンを選んでおく
        Sleep(0.0)
        PlayerUI.SetFocus(HealButton)

        race:
            block:
                HealButton.OnClick().Await()
                Healer.Pickup(Player)
            block:
                CancelButton.OnClick().Await()
            # 開いたままゲームを抜けた人の分も片付ける
            WaitUntilLeft(Player)

    WaitUntilLeft(Player:player)<suspends>:void =
        loop:
            Sleep(1.0)
            if (not GetPlayspace().GetPlayers().Find[Player]):
                break

    PlaceAtCenter(Content:widget):canvas =
        Center := vector2{X := 0.5, Y := 0.5}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Center, Maximum := Center}
                    Alignment := Center
                    SizeToContent := true
                    Widget := Content
```

操作できる画面では、2つ目の引数に[player_ui_slot](../player_ui_slot/README.md)を渡します。`InputMode`を`ui_input_mode.All`にすると、メニューが入力を受け取り、キャラクターは動きません。点数のような見せるだけの表示なら、`AddWidget(Root)`だけで足ります。`ZOrder`は大きい方が手前です。

閉じる処理は`defer`に入れています。入力を取ったままメニューが残ると、その人は何もできなくなるので、どの終わり方でも必ず外れる形にします。`Viewers`は、開いている間にもう一度押されて2枚重なるのを防いでいます。

## 動きと注意点
### 消すときは同じ部品を渡す
`RemoveWidget`には、`AddWidget`に渡したのと同じ部品を渡します。例では一番外側の`Root`です。中のボタンや、作り直した同じ形の部品を渡しても消えません。間違えてもエラーは出ないので、足した部品は変数に持っておきます。

外しても部品の中身は残ります。もう一度`AddWidget`すれば、同じ内容で出せます。

### コントローラーのためのSetFocus
コントローラーでは、選ばれているボタンが無いとメニューを動かせません。`SetFocus`には`canvas`や`stack_box`ではなく、中のボタンを渡します。選べない部品を渡すと、エラーも出ずに無視されます。

選んでいるボタンを`Collapsed`にすると、行き先が無くなって操作できなくなります。隠す前に、残るボタンへ`SetFocus`してください（[コントローラー操作](../../../uefn/03_UI_Presentation/GamepadFocusNavigation.md)）。

## 宣言
```verse
# The main interface for adding and removing `widget`s to a player's UI.
player_ui<native><public> := class<final><epic_internal>:
    # Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
    AddWidget<native><public>(Widget:widget):void

    # Adds `Widget` to this `player_ui` using `Slot` for configuration options.
    AddWidget<native><public>(Widget:widget, Slot:player_ui_slot):void

    # Removes `Widget` from this `player_ui`.
    RemoveWidget<native><public>(Widget:widget):void

    # Sets the user's focus on this `Widget`. The target `Widget`must be focusable, otherwise this has no effect.
    # If `SetFocus` is called before `AddWidget`, the `widget` will be focused after `AddWidget` is called,
    # unless a SetFocus is called on a different `widget` by the time `AddWidget` is called.
    SetFocus<native><public>(Widget:widget):void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddWidget` | 部品を画面に出す。前後の順番と入力の扱いは`player_ui_slot`で決める。 |
| `RemoveWidget` | 部品を画面から外す。 |
| `SetFocus` | コントローラーで選ばれている部品を決める。`AddWidget`より先に呼ぶと、足した時点で選ばれる。 |

## 関連
- [player_ui_slot](../player_ui_slot/README.md)
- [UIを出してから片付けるまで](../../../uefn/03_UI_Presentation/PlayerWidgetLifecycle.md)
- [選択メニューのサンプル](../../../uefn/06_Samples/ChoiceMenu.md)
