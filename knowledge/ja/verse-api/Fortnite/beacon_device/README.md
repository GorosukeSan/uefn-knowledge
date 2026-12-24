# beacon_device

> 要約: 次に行く場所を、島の中に見える目印やHUDのマーカーで示すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「あそこへ行く」を、遠くからでも見て分かるようにしたいときに使います。目印を出すデバイスは何種類かあるので、付ける相手と見せる場所で選びます。

| 見せたい物 | 使うデバイス |
| --- | --- |
| 島の中やHUDで、決まった場所 | `beacon_device` |
| ミニマップと全体マップで、決まった場所 | [map_indicator_device](../map_indicator_device/README.md) |
| ミニマップで、動くプレイヤー | [player_marker_device](../player_marker_device/README.md) |
| 1人だけに、目標の方向をパルスで | [map_indicator_device](../map_indicator_device/README.md)か[objective_device](../objective_device/README.md)の`ActivateObjectivePulse(Agent)` |

## 使い方
`Enable`と`Disable`は全員に効きます。人によって出し分けたいときは、デバイスは有効のままにして、`AddToShowList`と`RemoveFromShowList`で見せる人を選びます。次の例は、依頼を受けた人にだけ行き先を見せ、着いたら消します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

delivery_guide_device := class(creative_device):

    @editable
    AcceptButton:button_device = button_device{}

    # 届け先に置いたビーコン。「チームの視認性」は「なし」にしておく
    @editable
    DestinationBeacon:beacon_device = beacon_device{}

    @editable
    DestinationArea:volume_device = volume_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            AcceptButton.InteractedWithEvent.Subscribe(OnAccepted)
            DestinationArea.AgentEntersEvent.Subscribe(OnArrived)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnAccepted(Agent:agent):void =
        DestinationBeacon.AddToShowList(Agent)

    OnArrived(Agent:agent):void =
        DestinationBeacon.RemoveFromShowList(Agent)
```

表示の一覧とは別に、エディタの「チームの視認性」（*Team Visibility*）に合う人には、いつも見えています。デフォルトは全員なので、一覧の人だけに見せるには「なし」（*None*）に変えます。`RemoveFromShowList`を呼んだのに消えないときも、まずこの設定を見てください。

デフォルトで出るのは、島の中の光の柱だけです。HUDにもマーカーを出すには、「表示するビーコン」（*Beacon To Show*）を「両方」にします。「バッジ」ならHUDだけです。ただし、HUDのマーカーは、デフォルトではビーコンから20m以内にいる人にしか出ません。遠くからも見せるなら、「HUDアイコンが非表示になる距離」（*Hide HUD Icon At*）を伸ばします。

## 動きと注意点
チームで見せ分けるときは、「味方チーム」（どのチームの物か）と「チームの視認性」（誰に見せるか）を組で決めます。2024年6月に試したときは、デフォルトが中立と全員だったので、片方だけ変えても違いがほとんど出ませんでした（[デバイス別のメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)）。

## 宣言
```verse
# Used to show an in world visual effect and/or a HUD marker at the desired location.
beacon_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the specified `agent` to a list of `agent`s that the Beacon will be shown to. This list of `agent`s is maintained separately from the Team Visibility set of `agent`s.
    AddToShowList<public>(Agent:agent):void = external {}

    # Removes the specified `agent` from the show list. The `agent` will still see the Beacon if they meet the Team Visibility check.
    RemoveFromShowList<public>(Agent:agent):void = external {}

    # Removes all `agent`s from the show list. `Agent`s will still see the Beacon if they meet the Team Visibility check.
    RemoveAllFromShowList<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 目印を出す（全員に効く）。 |
| `Disable` | 目印を消す（全員に効く）。 |
| `AddToShowList` | 見せる人の一覧に加える。 |
| `RemoveFromShowList` | 見せる人の一覧から外す。 |
| `RemoveAllFromShowList` | 見せる人の一覧を空にする。 |

## 関連
- [従来デバイスの動きのメモ（表示・見え方）](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
- [点滅するビーコンの課題（learn.gorosuke.net）](https://learn.gorosuke.net/gorosuke-juku/time/blink-beacon/)
