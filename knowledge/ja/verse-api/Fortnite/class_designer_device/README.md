# class_designer_device

> 要約: クラス（体力・移動・初めの持ち物などをまとめた役割）を作り、誰がそのクラスなのかを調べられるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
クラスの中身はエディタで決めます。Verseから使うのは、「衛生兵だけが入れる部屋」のように、役割で扱いを変えたいときです。プレイヤーをこのクラスに切り替えるのは、[class_and_team_selector_device](../class_and_team_selector_device/README.md)の仕事です。

## 使い方
1人を調べるなら`IsOfClass`、そのクラスの全員に何かをするなら`GetClassMembers`を使います。次の例は、押した人が衛生兵なら救護室へ送り、違う人には理由を伝えます。衛生兵のデバイスには、エディタの「クラスID」（*Class Identifier*）に番号を入れておきます。デフォルトでは番号が無く、切り替え先に選べません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

medic_room_device := class(creative_device):

    @editable
    EntryButton:button_device = button_device{}

    @editable
    MedicClass:class_designer_device = class_designer_device{}

    @editable
    RoomTeleporter:teleporter_device = teleporter_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    DeniedText<localizes>:message = "衛生兵だけが入れます"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{EntryButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        if (MedicClass.IsOfClass[Agent]):
            RoomTeleporter.Teleport(Agent)
        else:
            HUDMessage.Show(Agent, DeniedText)
```

どちらもその時点の状態を返すだけで、クラスが変わったことは知らせません。切り替わった瞬間に処理したいときは、切り替える側のデバイスの`ClassSwitchedEvent`をサブスクライブします。

初めの持ち物をここで設定したうえでVerseからも配ると、二重になります。どちらか片方に決めておきましょう（[クラスとアイテムの分担](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)）。

## 宣言
```verse
# Used together with `class_and_team_selector_device` to create class based gameplay. Defines custom class attributes and inventory loadouts.
class_designer_device<public> := class<concrete><final>(creative_device_base):
    # Returns an array of agents that are currently of *Class* defined by this device.
    GetClassMembers<public>()<reads>:[]agent = external {}

    # Is true if `Agent` is on *Class* defined by this device.
    IsOfClass<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsOfClass` | その人がこのクラスなら成功する。 |
| `GetClassMembers` | 今このクラスの人の配列を返す。 |

## 関連
- [クラスを切り替えるclass_and_team_selector_device](../class_and_team_selector_device/README.md)
- [アイテム付与・インベントリ・クラス設定](../../../uefn/04_Gameplay_Platform/ItemsInventoryAndClassSetup.md)
