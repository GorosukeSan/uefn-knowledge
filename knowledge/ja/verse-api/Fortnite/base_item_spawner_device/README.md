# base_item_spawner_device

> 要約: アイテムを出すデバイスに共通する親の型です。拾った人を知らせる`ItemPickedUpEvent`を持っています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
直接は作れない型です（`<epic_internal>`）。`@editable`には、受け継いだ[item_spawner_device](../item_spawner_device/README.md)か[elimination_manager_device](../elimination_manager_device/README.md)を書きます。

この型が役に立つのは、2種類をまとめて扱う関数を書くときです。どちらの「拾われた」も、同じイベントで受け取れます。

## 使い方
次の例は、地面に置いたアイテムと、倒された人が落としたアイテムの両方で、拾った数を合わせて数えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pickup_counter_device := class(creative_device):

    @editable
    GroundItem:item_spawner_device = item_spawner_device{}

    @editable
    DroppedItem:elimination_manager_device = elimination_manager_device{}

    var PickupCounts:[agent]int = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Watch(GroundItem)
        Watch(DroppedItem)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    Watch(Spawner:base_item_spawner_device):void =
        set Subscriptions += array{Spawner.ItemPickedUpEvent.Subscribe(OnPickedUp)}

    OnPickedUp(Agent:agent):void =
        Count := (PickupCounts[Agent] or 0) + 1
        if (set PickupCounts[Agent] = Count) {}
```

`Watch`の引数が親の型なので、どちらのデバイスもそのまま渡せます。

## 宣言
```verse
# Base class for devices that spawn items.
base_item_spawner_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Signaled when an `agent` picks up the spawned item.
    # Sends the `agent` that picked up the item.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemPickedUpEvent` | `listenable(agent)` | アイテムを拾った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
