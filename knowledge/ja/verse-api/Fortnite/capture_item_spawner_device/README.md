# capture_item_spawner_device

> 要約: 旗のような「奪い合う物」を1つ出し、拾われた・落とされた・運び終わったを知らせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
旗取りや、宝を持ち帰るゲームに使います。追うのは1つだけなので、チームごとに旗があるなら2台置きます。運ぶ先には[capture_area_device](../capture_area_device/README.md)が使えます。

## 使い方
次の例は、旗を持っている人にマーカーを付けて、どこにいるかを全員に見せます。置いただけでは何も出ないので、旗にするアイテムをデバイスに登録しておきます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

flag_carrier_device := class(creative_device):

    @editable
    Flag:capture_item_spawner_device = capture_item_spawner_device{}

    @editable
    CarrierMarker:player_marker_device = player_marker_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Flag.ItemPickedUpEvent.Subscribe(OnPickedUp)
            Flag.ItemDroppedEvent.Subscribe(OnReleased)
            Flag.ItemCapturedEvent.Subscribe(OnReleased)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPickedUp(Agent:agent):void =
        CarrierMarker.Attach(Agent)

    OnReleased(Agent:agent):void =
        CarrierMarker.Detach(Agent)
```

手から離れたことは、落とした（`ItemDroppedEvent`）と運び終わった（`ItemCapturedEvent`）の2つのイベントで届きます。片方だけをサブスクライブすると、旗を持っていない人にマーカーが残ってしまうので、両方で外します。

落ちた旗が元の場所へ戻ったことは`ItemReturnedEvent`で分かります。渡されるのは戻した人なので、守った人に点を入れるときに使えます。時間がたったら自動で戻す設定（「ドロップアイテムのリターン」、*Return Dropped Items*）は、デフォルトでは「なし」です。

## 宣言
```verse
# Spawns and tracks a single item as a game objective (e.g. flag).
capture_item_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when spawned item is captured.
    # Sends the `agent` that captured the item.
    ItemCapturedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is picked up.
    # Sends the `agent` that picked up the item.
    ItemPickedUpEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is dropped.
    # Sends the `agent` that dropped the item.
    ItemDroppedEvent<public>:listenable(agent) = external {}

    # Signaled when spawned item is returned.
    # Sends the `agent` that returned the item.
    ItemReturnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ItemPickedUpEvent` | `listenable(agent)` | 拾われたときに届く。拾った人を渡す。 |
| `ItemDroppedEvent` | `listenable(agent)` | 落とされたときに届く。落とした人を渡す。 |
| `ItemCapturedEvent` | `listenable(agent)` | 確保された（運び終わった）ときに届く。確保した人を渡す。 |
| `ItemReturnedEvent` | `listenable(agent)` | 戻されたときに届く。戻した人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [運ぶ先を作るcapture_area_device](../capture_area_device/README.md)
- [人に付けるplayer_marker_device](../player_marker_device/README.md)
