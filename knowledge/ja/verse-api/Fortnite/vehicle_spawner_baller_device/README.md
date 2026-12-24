# vehicle_spawner_baller_device

> 要約: Baller（ボーラー）を出すデバイスです。出し直しや乗り降りのイベントは[vehicle_spawner_device](../vehicle_spawner_device/README.md)と同じで、これにエネルギーの補給が加わります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使い方
Ballerはエネルギーで動き、尽きると`OutOfEnergyEvent`が届きます。`RefillEnergy`を呼べばすぐに満タンに戻るので、「補給所に着いたら回復」「尽きたら失格」といったルールをここで作れます。

ただし、デフォルトではエネルギーが減りません。詳細パネルの「無限のエネルギーを保有する」（*Has Infinite Energy*）を「いいえ」にしておきます。「はい」のままだと、`OutOfEnergyEvent`は届きません。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

baller_station_device := class(creative_device):

    @editable
    Baller:vehicle_spawner_baller_device = vehicle_spawner_baller_device{}

    # 補給所に置いたトリガー
    @editable
    StationTrigger:trigger_device = trigger_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            StationTrigger.TriggeredEvent.Subscribe(OnStationReached)
            Baller.OutOfEnergyEvent.Subscribe(OnOutOfEnergy)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStationReached(MaybeAgent:?agent):void =
        Baller.RefillEnergy()

    # 補給が間に合わなかったら、最初の位置から出し直す
    OnOutOfEnergy():void =
        Baller.RespawnVehicle()
```

この例で扱うBallerは1台です。だれがトリガーを踏んでもそのBallerに補給します。

## 宣言
```verse
# Specialized `vehicle_spawner_device` that allows a Baller vehicle to be configured and spawned.
vehicle_spawner_baller_device<public> := class<concrete><final>(vehicle_spawner_device):
    # Signaled when the vehicle runs out of energy.
    OutOfEnergyEvent<public>:listenable(tuple()) = external {}

    # Refills the vehicle's energy.
    RefillEnergy<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `OutOfEnergyEvent` | `listenable(tuple())` | エネルギーが尽きたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `RefillEnergy` | エネルギーを補給する。 |
