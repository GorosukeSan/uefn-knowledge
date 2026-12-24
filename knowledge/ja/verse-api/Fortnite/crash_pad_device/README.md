# crash_pad_device

> 要約: 乗った人を高く跳ね上げ、落下ダメージからも守るクラッシュパッドです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
アスレチックの足場や、高い所から安全に降りる着地点に使います。飛ばす向きや強さを細かく決めたいなら[movement_modulator_device](../movement_modulator_device/README.md)、風で運び続けたいなら[skydive_volume_device](../skydive_volume_device/README.md)が合います。

## 使い方
3回跳ぶと5秒間使えなくなる足場です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

tired_pad_device := class(creative_device):

    @editable
    CrashPad:crash_pad_device = crash_pad_device{}

    @editable
    LaunchLimit:int = 3

    @editable
    RestSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            for (Count := 1..LaunchLimit):
                CrashPad.LaunchedEvent.Await()
            CrashPad.Disable()
            Sleep(RestSeconds)
            CrashPad.Enable()
```

跳ねるたびに`LaunchedEvent`が届き、跳んだ人が渡されます。「10回跳んだら景品」や「最後に跳んだ人が当たり」のような数え方に使えます。

`Disable`の間は跳ねません。2枚を交互に切り替えれば、渡る順番を考えさせる足場になります。ボタンで切り替える練習は、下の関連の課題にあります。

## 宣言
```verse
# Used to place a crash pad that can bounce players and protect them from fall damage.
crash_pad_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is launched by this device.
    # Sends the launched `agent`.
    LaunchedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `LaunchedEvent` | `listenable(agent)` | 跳ね上げたときに届く。跳んだ人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |

## 関連
- [ボタンで切り替える課題（learn.gorosuke.net）](https://learn.gorosuke.net/gorosuke-juku/start/crash-pad-switch/)
