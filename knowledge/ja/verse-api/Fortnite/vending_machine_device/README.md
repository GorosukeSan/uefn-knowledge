# vending_machine_device

> 要約: 並べたアイテムを、資源と引き換えに出す自動販売機です。3種類まで入れられて、ピッケルで叩くと次の商品に切り替わります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
木・石・金属などの代金を払って武器を買う、という定番のお店を、コードなしで作れるデバイスです。商品と値段は詳細パネルで決めます。

自分で数えているコインで買わせたい、買える条件を付けたいという場合は、[button_device](../button_device/README.md)と[item_granter_device](../item_granter_device/README.md)を組み合わせる方が合っています（[お店のサンプル](../../../uefn/06_Samples/ItemShop.md)）。

## 使い方
Verseの出番は、お店の開け閉めと、買われたことの記録です。ここでは、ラウンドが始まって60秒たつと開店し、買った人に得点を入れます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

timed_shop_device := class(creative_device):

    @editable
    VendingMachine:vending_machine_device = vending_machine_device{}

    @editable
    PurchaseScore:score_manager_device = score_manager_device{}

    @editable
    OpenAfterSeconds:float = 60.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{VendingMachine.ItemSpawnedEvent.Subscribe(OnPurchased)}
        VendingMachine.Disable()
        Sleep(OpenAfterSeconds)
        VendingMachine.Enable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # Agent は買った人
    OnPurchased(Agent:agent):void =
        PurchaseScore.Activate(Agent)
```

商品の値段は、デフォルトでは3つとも「コストなし」です。素材と引き換えにするなら、詳細パネルで決めておきます。

`CycleToNextItem`は、ピッケルで叩いたときと同じように、表示を次の商品へ進めます。時間で商品が入れ替わるお店にするなら、これを`Sleep`と組み合わせて呼びます。

`SpawnItem`は、買い物なしで商品を出します。買った人がいないので、v44.00で商品を設定していない自動販売機から呼んだときは、`ItemSpawnedEvent`は届きませんでした。無料で配ったぶんも数えたいときは、呼んだ所で数えます。

## 宣言
```verse
# Holds and spawns items, with an optional cost for each item. Can hold up to three items, and `agent`s can cycle between these by hitting the machine with their pickaxe.
vending_machine_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an item is spawned from this device.
    # Sends the `agent` that used this device.
    ItemSpawnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Cycles the screen to show the next item.
    CycleToNextItem<public>():void = external {}

    # Spawns an item.
    SpawnItem<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemSpawnedEvent` | `listenable(agent)` | 商品が出たときに届く。使った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 買えるようにする。 |
| `Disable` | 買えないようにする。 |
| `CycleToNextItem` | 表示を次の商品へ進める。 |
| `SpawnItem` | 商品を出す。 |

## 関連
- [コインを払ってアイテムを買う](../../../uefn/06_Samples/ItemShop.md)
