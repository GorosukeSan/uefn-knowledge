# emp_volume_hazard_rocketracing_device

> 要約: 範囲に入ったRocket Racingの乗り物を減速させる仕掛けです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
Rocket Racingのコースで、避けて走らせたい場所に置きます。加速させる[boost_pad_rocketracing_device](../boost_pad_rocketracing_device/README.md)と対になるデバイスで、関数とイベントの名前も同じです。2つを交互に切り替える関門の例は、そちらのページにあります。

## 使い方
先頭の1台がかかると5秒だけ止まり、後続を通す使い方です。追い抜きのきっかけになります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

leader_penalty_device := class(creative_device):

    @editable
    EmpHazard:emp_volume_hazard_rocketracing_device = emp_volume_hazard_rocketracing_device{}

    @editable
    RestSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            EmpHazard.TriggerEvent.Await()
            EmpHazard.Disable()
            Sleep(RestSeconds)
            EmpHazard.Enable()
```

減速の強さと長さは決まっていて、変えられません。デバイスの設定で選べるのは範囲の形で、Verseから変えられるのは有効か無効かだけです。

`TriggerEvent`が渡す`?agent`は、かかった乗り物を運転している人です。その人に通知を出すなら、`?`で取り出してから使います。

## 宣言
```verse
# A configurable EMP Volume Hazard that slows Rocket Racing Vehicles.
emp_volume_hazard_rocketracing_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable this device. While enabled, this slows Rocket Racing Vehicles.
    Enable<override>():void = external {}

    # Disable this device. While disabled, this has no effect on Rocket Racing Vehicles.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Signals when a Rocket Racing Vehicle triggers this device, returning the `agent` driving the instigating vehicle, if applicable.
    TriggerEvent<public>:listenable(?agent) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TriggerEvent` | `listenable(?agent)` | Rocket Racingの乗り物がかかったときに届く。運転している人を渡し、いなければ空。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。乗り物を減速させる。 |
| `Disable` | 無効にする。乗り物に影響しない。 |
| `IsEnabled` | 有効なら成功する。 |
