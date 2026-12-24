# vine_rail_device

> 要約: ツタの見た目をしたグラインドレールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
森や遺跡など、金属のレールが浮いてしまう場所で[grind_rail_device](../grind_rail_device/README.md)の代わりに使います。使い方は同じですが、こちらには色を変える関数がありません。

## 使い方
次の例は、仕掛けを動かすと隠れていたツタが現れ、30秒だけ渡れる近道です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hidden_vine_device := class(creative_device):

    @editable
    Vine:vine_rail_device = vine_rail_device{}

    @editable
    RevealTrigger:trigger_device = trigger_device{}

    @editable
    OpenSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        CloseVine()
        loop:
            RevealTrigger.TriggeredEvent.Await()
            Vine.Show()
            Vine.Enable()
            Sleep(OpenSeconds)
            CloseVine()

    # 見えないまま乗れる状態を作らない
    CloseVine():void =
        Vine.Hide()
        Vine.Disable()
```

`Hide`と`Disable`を必ず組で呼んでいるのは、`Hide`だけだと、見えないツタに乗れてしまうためです。始まりの状態を`OnBegin`の先頭で作っておけば、エディタ側の設定に左右されません。

デフォルトでは、`Disable`を呼んでも、滑っている途中の人は落ちません。止めた瞬間に降ろしたい場合は、「無効時に滑走を終了」（*End Grinding on Disable*）をオンにします。

消える前に乗っている人を気にするなら、`StartedGrindingEvent`と`EndedGrindingEvent`で人数を数え、0になってから閉じます。数え方は[grind_rail_device](../grind_rail_device/README.md)の例と同じです。

## 宣言
```verse
# Used to create a customizable vine version of the Grind Rails.
vine_rail_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device, letting players grind on the vines.
    Enable<public>():void = external {}

    # Disables this device, preventing players from grinding on the vines.
    Disable<public>():void = external {}

    # Hides the track. Players can still grind on the track if it is enabled.
    Hide<public>():void = external {}

    # Make this track visible.
    Show<public>():void = external {}

    # Signaled when an `agent` starts grinding on this `vine_rail_device`.
    StartedGrindingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` starts grinding on this `vine_rail_device`.
    EndedGrindingEvent<public>:listenable(agent) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StartedGrindingEvent` | `listenable(agent)` | 滑り始めた人を渡す。 |
| `EndedGrindingEvent` | `listenable(agent)` | 滑り終えた人を渡す。digestのコメントの「滑り始めたとき」は書き間違い。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | ツタに乗れるようにする。 |
| `Disable` | ツタに乗れないようにする。 |
| `Hide` | ツタを見えなくする。有効なら乗れるまま。 |
| `Show` | ツタを見えるようにする。 |
