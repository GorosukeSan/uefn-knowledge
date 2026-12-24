# air_vent_device

> 要約: 人や乗り物、物を上空へ吹き上げるデバイスです。Verseから止めたり、好きなときに作動させたりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
乗った人を吹き上げるので、高い所へ登る手段や、間欠泉のような仕掛けに使えます。イベントを持たないので、誰が飛んだかは分かりません。跳ねた人に得点を渡すなら[bouncer_device](../bouncer_device/README.md)を使います。そのページに、移動の仕掛けの選び方もまとめてあります。

## 使い方
デフォルトでは常に有効で、乗った人をすぐに飛ばします。次の例は、普段は止めておき、8秒ごとに2秒だけ吹き上がる間欠泉にします。直前に音を鳴らして、上に乗る時間を作っています。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

geyser_device := class(creative_device):

    @editable
    Vent:air_vent_device = air_vent_device{}

    @editable
    WarningSound:audio_player_device = audio_player_device{}

    @editable
    IntervalSeconds:float = 8.0

    @editable
    WarningSeconds:float = 1.5

    @editable
    BlowSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        loop:
            Vent.Disable()
            Sleep(IntervalSeconds)
            WarningSound.Play()
            Sleep(WarningSeconds)
            Vent.Enable()
            Sleep(BlowSeconds)
```

上に乗っている人を知る必要があるなら、同じ場所に[volume_device](../volume_device/README.md)を重ねて、`Enable`を呼ぶ直前に中の人を調べます。

## 宣言
```verse
# Used to boost `agent`s, vehicles, and other objects upwards into the air.
air_vent_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device.
    Activate<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Activate` | 押し上げる動きを作動させる。 |
