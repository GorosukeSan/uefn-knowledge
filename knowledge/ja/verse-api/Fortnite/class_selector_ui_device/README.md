# class_selector_ui_device

> 要約: プレイヤーにクラスを選ばせる画面を出すデバイスです。選んだクラスの番号をVerseで受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「戦士・盗賊・魔法使い」のように、始める前に役割を選ばせるゲームに使います。クラスの中身は[class_designer_device](../class_designer_device/README.md)で作ります。画面を出さず、触れたら切り替わる形にしたい場合は[class_and_team_selector_device](../class_and_team_selector_device/README.md)です。

## 使い方
選べるようにするクラスは、1つにつき1台の`class_designer_device`で作り、「UIに表示」（*Visible in UI*）をオンにしておきます（デフォルトはオンです）。このデバイス自体は、島に1台だけ置けます。

デフォルトでは、プレイヤーがスポーンすると画面が自動で出て、30秒たつと自動で選ばれます。次の例は、それに加えて、ボタンで選び直せるようにし、選んだクラスに合わせた追加の装備を渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

class_equipment_device := class(creative_device):

    @editable
    ClassUI:class_selector_ui_device = class_selector_ui_device{}

    @editable
    ChangeButton:button_device = button_device{}

    # クラス 1、2、3 … の順に並べる
    @editable
    EquipmentGranters:[]item_granter_device = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            ChangeButton.InteractedWithEvent.Subscribe(OnChangePressed)
            ClassUI.ClassChangedEvent.Subscribe(OnClassChanged)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnChangePressed(Agent:agent):void =
        ClassUI.Show(Agent)

    OnClassChanged(Agent:agent, ClassNumber:int):void =
        if (Granter := EquipmentGranters[ClassNumber - 1]):
            Granter.GrantItem(Agent)
```

`ClassChangedEvent`は、人とクラスの番号を組にして渡します。番号は1から始まる一方、配列のインデックスは0からなので、1を引いて使います。配列に無い番号なら`if`が失敗し、何も渡しません。

### 似た2つのイベント
`ClassSelectedEvent`は選んだとき、`ClassChangedEvent`は実際にクラスが変わったときに届きます。装備を渡すように、変わった後のクラスを使う処理は後者で受けます。

## 動きと注意点
- プレイヤーがマップの画面からクラスを変えたときは、デフォルトでは次のリスポーンで切り替わります。「次のリスポーンで変更」（*Change on Next Respawn*）で変えられます。
- 自分で決めたタイミングだけで画面を出したい場合は、「ポップアップUIを表示する」（*Show Popup UI*）を「手動のみ」（*Manually Only*）に変え、`Show(Agent)`を呼びます。
- デフォルトでは画面に閉じるボタンがありません。「閉じるボタンを表示」（*Show Close Button*）をオンにした場合は、選ばずに閉じる人がいるので、`UIClosedEvent`でその後の扱いを決めます。

## 宣言
```verse
# Used to allow players to select their *Class* from a *Class Selector UI*.
class_selector_ui_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` selects a class.
    # Sends the `agent` that selected a class.
    ClassSelectedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` changes a class.
    # Sends the `agent` that selected a class and the `int` class that the player has changed to.
    ClassChangedEvent<public>:listenable(tuple(agent, int)) = external {}

    # Signaled when an `agent` closes the UI.
    # Sends the `agent` that closed the UI.
    UIClosedEvent<public>:listenable(agent) = external {}

    # Signaled when the UI is opened.
    # Sends the `agent` that is responsible for opening the UI.
    UIOpenedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Show the *Class Selector UI* to `Agent`.
    Show<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ClassSelectedEvent` | `listenable(agent)` | クラスを選んだ人を渡す。 |
| `ClassChangedEvent` | `listenable(tuple(agent, int))` | クラスが変わった人と、変わった後のクラスの番号を渡す。 |
| `UIClosedEvent` | `listenable(agent)` | 画面を閉じた人を渡す。 |
| `UIOpenedEvent` | `listenable(agent)` | 画面を開いた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Show` | 渡した人に、クラスを選ぶ画面を出す。 |
