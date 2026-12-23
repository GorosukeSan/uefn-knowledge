# water_device

> 要約: 泳ぐ・釣り・ボート運転ができる水のボリュームを作って操作するデバイス。入水・出水や、水位の上昇・下降の完了のイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create and manipulate volumes of water where players can swim, fish, or drive boats.
water_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters the water.
    # Sends `agent` that entered the water.
    AgentEntersWaterEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the water.
    # Sends `agent` that exited the water.
    AgentExitsWaterEvent<public>:listenable(agent) = external {}

    # Signals when the volume is filled to the water level set in the *Default Vertical Water Percentage* option.
    VerticalFillingCompletedEvent<public>:listenable(tuple()) = external {}

    # Signals when the water volume is completely empty.
    VerticalEmptyingCompletedEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the water level in the volume to the value set in the *Default Vertical Water Percentage* option.
    (/Fortnite.com/Devices/water_device:)Reset<public>():void = external {}

    # Starts vertically emptying the water in the volume.
    BeginVerticalEmptying<public>():void = external {}

    # Starts vertically filling the water in the volume.
    BeginVerticalFilling<public>():void = external {}

    # Stops filling or emptying the volume.
    StopVerticalMovement<public>():void = external {}

    # Resumes either filling or emptying the volume.
    ResumeVerticalMovement<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentEntersWaterEvent` | `AgentEntersWaterEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters the water. Sends `agent` that entered the water. |
| `AgentExitsWaterEvent` | `AgentExitsWaterEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits the water. Sends `agent` that exited the water. |
| `VerticalFillingCompletedEvent` | `VerticalFillingCompletedEvent<public>:listenable(tuple()) = external {}` | Signals when the volume is filled to the water level set in the *Default Vertical Water Percentage* option. |
| `VerticalEmptyingCompletedEvent` | `VerticalEmptyingCompletedEvent<public>:listenable(tuple()) = external {}` | Signals when the water volume is completely empty. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the water level in the volume to the value set in the *Default Vertical Water Percentage* option. |
| [BeginVerticalEmptying](BeginVerticalEmptying.md) | Starts vertically emptying the water in the volume. |
| [BeginVerticalFilling](BeginVerticalFilling.md) | Starts vertically filling the water in the volume. |
| [StopVerticalMovement](StopVerticalMovement.md) | Stops filling or emptying the volume. |
| [ResumeVerticalMovement](ResumeVerticalMovement.md) | Resumes either filling or emptying the volume. |

## 実機での挙動
<!-- CHK:BEGIN -->
