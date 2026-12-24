# water_device

> 要約: 泳ぐ・釣り・ボート運転ができる水のボリュームを作って操作するデバイス。入水・出水や、水位の上昇・下降の完了のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| `AgentEntersWaterEvent` | `AgentEntersWaterEvent<public>:listenable(agent) = external {}` | `agent` が水に入ったときに通知する。水に入った `agent` を送る。 |
| `AgentExitsWaterEvent` | `AgentExitsWaterEvent<public>:listenable(agent) = external {}` | `agent` が水から出たときに通知する。水から出た `agent` を送る。 |
| `VerticalFillingCompletedEvent` | `VerticalFillingCompletedEvent<public>:listenable(tuple()) = external {}` | ボリュームが *Default Vertical Water Percentage* オプションで設定した水位まで満たされたときに通知する。 |
| `VerticalEmptyingCompletedEvent` | `VerticalEmptyingCompletedEvent<public>:listenable(tuple()) = external {}` | 水のボリュームが完全に空になったときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [Reset](Reset.md) | ボリューム内の水位を、*Default Vertical Water Percentage* オプションの値へ戻す。 |
| [BeginVerticalEmptying](BeginVerticalEmptying.md) | ボリューム内の水を縦方向に減らし始める。 |
| [BeginVerticalFilling](BeginVerticalFilling.md) | ボリューム内の水を縦方向に増やし始める。 |
| [StopVerticalMovement](StopVerticalMovement.md) | ボリュームの水を増やす、または減らす動作を止める。 |
| [ResumeVerticalMovement](ResumeVerticalMovement.md) | ボリュームの水を増やす、または減らす動作を再開する。 |
