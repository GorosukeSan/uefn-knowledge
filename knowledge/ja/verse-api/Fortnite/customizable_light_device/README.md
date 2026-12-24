# customizable_light_device

> 要約: 島に置いた明かりを、ゲームの出来事に合わせて点けたり、暗くしたりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
警報、停電、正解の合図のように、明かりで状態を伝えたいときに使います。Verseから変えられるのは、点け消しと、決まった量の明暗だけです。色や明るさの数値を直接動かしたいときは、Scene Graphの`light_component`を使った[点滅する明かり](../../../uefn/06_Samples/BlinkingLight.md)の形にします。

## 使い方
次の例は、トリガーが作動すると明かりを数回点滅させ、最後に元の状態へ戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

alarm_light_device := class(creative_device):

    @editable
    Alarm:trigger_device = trigger_device{}

    @editable
    Light:customizable_light_device = customizable_light_device{}

    @editable
    BlinkCount:int = 6

    @editable
    BlinkSeconds:float = 0.3

    OnBegin<override>()<suspends>:void =
        loop:
            Alarm.TriggeredEvent.Await()
            for (Index := 1..BlinkCount):
                Light.Toggle()
                Sleep(BlinkSeconds)
            Light.Reset()
```

最後の`Reset`は、明かりを初めの状態に戻します。点滅の回数が奇数でも偶数でも、終わった後の状態がそろいます。

点滅している間はトリガーを待っていないので、途中でもう一度作動しても点滅は重なりません。

少しずつ暗くするときは、`DimLight`を間を空けて何度か呼びます。1回で変わる量はエディタの「明かりを暗くする量」（*Dimming Amount*）で決まり、`UndimLight`は同じ量だけ明るくします。デフォルトは70%と大きいので、段階を付けるなら小さくしておきます。

## 宣言
```verse
# Used to create a light which can have its color and brightness manipulated in response to in-game events.
customizable_light_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the light to its initial state.
    (/Fortnite.com/Devices/customizable_light_device:)Reset<public>():void = external {}

    # Turns on the light.
    TurnOn<public>():void = external {}

    # Turns off the light.
    TurnOff<public>():void = external {}

    # Toggles between `TurnOn` and `TurnOff`.
    Toggle<public>():void = external {}

    # Dims the light by *Dimming Amount*.
    DimLight<public>():void = external {}

    # Brightens the light by *Dimming Amount*.
    UndimLight<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `TurnOn` | 明かりを点ける。 |
| `TurnOff` | 明かりを消す。 |
| `Toggle` | 点いていれば消し、消えていれば点ける。 |
| `DimLight` | *Dimming Amount*の分だけ暗くする。 |
| `UndimLight` | *Dimming Amount*の分だけ明るくする。 |
| `Reset` | 初めの状態に戻す。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [点滅する明かりを、危険の合図に切り替える](../../../uefn/06_Samples/BlinkingLight.md)
- [ライティングのまとめ](../../../uefn/03_UI_Presentation/LightingAndNonLumen.md)
