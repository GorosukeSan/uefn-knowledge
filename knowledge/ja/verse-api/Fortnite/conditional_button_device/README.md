# conditional_button_device

> 要約: 決まったアイテムを必要な数だけ持っている人が押せるボタンです。足りないまま押した人も分かります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
鍵のかかった扉、素材の納品、アイテムで払うお店に使います。「持っているか」「何個足りないか」をデバイスが調べるので、持ち物を数えるコードは要りません。払うのがアイテムではなくVerseの変数（コインなど）なら、[button_device](../button_device/README.md)と自分の判定を組み合わせます（[コインを払ってアイテムを買う](../../../uefn/06_Samples/ItemShop.md)）。

## 使い方
素材にするアイテムは、先に詳細パネルで登録します。2種類以上使う場合は「キーアイテムスロットの数」（*Number of Key Item Slots*）を増やします（3種類まで）。コードの`KeyItemIndex`は登録した順の番号で、1つ目が0です。

押した結果は2つのイベントに分かれます。足りていれば`ActivatedEvent`、足りなければ`NotEnoughItemsEvent`です。次の例は、素材を3個納めると門が開き、足りない人には残りの数を知らせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

delivery_gate_device := class(creative_device):

    @editable
    DeliveryButton:conditional_button_device = conditional_button_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    @editable
    RequiredCount:int = 3

    ShortageText<localizes>(Count:int):message = "あと{Count}個必要です"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 0 は、詳細パネルで 1 つ目に登録したアイテム
        DeliveryButton.SetItemCountRequired(0, RequiredCount)
        set Subscriptions = array:
            DeliveryButton.ActivatedEvent.Subscribe(OnDelivered)
            DeliveryButton.NotEnoughItemsEvent.Subscribe(OnNotEnough)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDelivered(Agent:agent):void =
        Gate.Disable()

    OnNotEnough(Agent:agent):void =
        Missing := DeliveryButton.GetItemCountRequired(0) - DeliveryButton.GetItemCount(Agent, 0)
        MessageDevice.Show(Agent, ShortageText(Missing))
```

足りない数は、必要な数から`GetItemCount(Agent, 0)`を引いて出しています。2種類以上を登録したら、ほかの番号の分も同じように調べます。似た名前の`GetRemainingItemCountRequired`は、`Agent`を取らないので、その人があと何個かを出す用途には使えません。

### 押す前に調べる
`HasAllItems[Agent]`は、必要な数がそろっていれば成功します。`IsHoldingItem[Agent]`が見るのは、登録したアイテムを今手に持っているかどうかです。「素材がそろった人に案内を出す」なら前者、「松明を手に持っている間だけ」なら後者を使います。

## 動きと注意点
- 必要な数はボタンに1つで、全員に効きます。買うたびに値上げするお店を作ると、ほかの人の値段も上がります。
- `Reset()`を呼んでも、`SetItemCountRequired`で変えた数は戻りませんでした。操作の秒数は戻りました（v44.00）。ラウンドごとに最初の数へ戻すなら、最初の値を変数に取っておいて入れ直します。
- 登録していない5番に`SetItemCountRequired`で2を設定しても、読み返すと0のままで、エラーも出ませんでした（v44.00）。数が変わらないときは、番号を見直してください。
- `Activate(Agent)`でコードから押しても、条件は同じように調べられます。何も持っていない人で呼ぶと、`NotEnoughItemsEvent`の方が届きました（v44.00）。同じ人で無効の間に呼ぶと、どちらのイベントも届きませんでした。
- 素材を使わずに持っているかだけを調べたいときは、詳細パネルの「キーアイテムを消費」（*Consume Key Items*）をオフにします。

## 宣言
```verse
# Used to create a specialized button which can only be activated when `agent`s are carrying specific items.
conditional_button_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when this device fails to activate because `agent` didn't have the required items.
    # Sends the `agent` that attempted to activate the device.
    NotEnoughItemsEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets this device to its original settings.
    (/Fortnite.com/Devices/conditional_button_device:)Reset<public>():void = external {}

    # Activates this device. `Agent` is used as the instigator of the action.
    Activate<public>(Agent:agent):void = external {}

    # Toggles the conditional button state. `Agent` is used as the instigator of the action.
    Toggle<public>(Agent:agent):void = external {}

    # Sets the text that appears when `agent`s approach the device. `Text` is limited to `150` characters and will revert back to default if empty.
    SetInteractionText<public>(Text:message):void = external {}

    # Sets the time (in seconds) that an interaction with this device should take to complete.
    SetInteractionTime<public>(Time:float):void = external {}

    # Returns the time (in seconds) that an interaction with this device will take to complete.
    GetInteractionTime<public>()<transacts>:float = external {}

    # Sets the quantity of a specific key item type that needs to be collected in order to activate the switch.
    # `KeyItemIndex` ranges from `0` to number of key item types - 1.
    SetItemCountRequired<public>(KeyItemIndex:int, Count:int):void = external {}

    # Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch.
    GetItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}

    # Returns the remaining quantity of a specific key item type that needs to be collected in order to activate the switch.
    GetRemainingItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}

    # Sets the score to be awarded for a key item. `KeyItemIndex` ranges from `0` to number of key item types - 1.
    SetItemScore<public>(KeyItemIndex:int, Score:int):void = external {}

    # Returns the score to be awarded for a key item.
    GetItemScore<public>(KeyItemIndex:int)<transacts>:int = external {}

    # Returns how many items an `Agent` has of the item stored at `KeyItemIndex`.
    GetItemCount<public>(Agent:agent, KeyItemIndex:int):int = external {}

    # Returns if the `Agent` has all of the items required to interact with this Device.
    HasAllItems<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns if the `Agent` is currently holding any of the items stored in the Device.
    IsHoldingItem<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns if the `Agent` is currently holding the item stored at `KeyItemIndex`.
    IsHoldingItem<public>(Agent:agent, KeyItemIndex:int)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | 必要なアイテムを持って押したときに届く。押した人を渡す。 |
| `NotEnoughItemsEvent` | `listenable(agent)` | 足りないまま押したときに届く。押した人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 押せるようにする。 |
| `Disable` | 押せないようにする。 |
| `Reset` | 最初の設定に戻す。必要な数は戻らない（v44.00）。 |
| `Activate` | `Agent`が押したことにする。持ち物の条件も調べる。 |
| `Toggle` | `Agent`の操作として、ボタンの状態を切り替える。 |
| `SetInteractionText` | 近づいたときに出る文を設定する（150文字まで。空なら元の文に戻る）。 |
| `SetInteractionTime` | 操作に必要な秒数を設定する。 |
| `GetInteractionTime` | 操作に必要な秒数を返す。 |
| `SetItemCountRequired` | 番号で選んだアイテムの必要な数を設定する。 |
| `GetItemCountRequired` | 番号で選んだアイテムの必要な数を返す。 |
| `GetRemainingItemCountRequired` | 番号で選んだアイテムの、残りの必要な数を返す。 |
| `SetItemScore` | 番号で選んだアイテムで入る点を設定する。 |
| `GetItemScore` | 番号で選んだアイテムで入る点を返す。 |
| `GetItemCount` | `Agent`が持っている、番号で選んだアイテムの数を返す。 |
| `HasAllItems` | `Agent`が必要なアイテムを全部持っていれば成功する。 |
| `IsHoldingItem` | `Agent`が登録したアイテムを手に持っていれば成功する。番号を渡すと、その品だけを調べる。 |

## 関連
- [従来デバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
- [条件付きボタンのショップ（learn.gorosuke.net）](https://learn.gorosuke.net/device/signal/conditional-button/)
