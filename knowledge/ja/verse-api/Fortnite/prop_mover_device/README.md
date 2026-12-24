# prop_mover_device

> 要約: 建物やプロップを動かし、さまざまな衝突イベントへの反応をカスタマイズするデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to move around a building or prop, and customize responses to various collision event types.
prop_mover_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is enabled.
    EnabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is disabled.
    DisabledEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop movement begins.
    BeganEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop movement ends.
    EndedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop reaches its destination.
    FinishedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop changes its direction.
    MovementModeChangedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop hits an `agent`.
    # Sends the `agent` hit by the prop.
    AgentHitEvent<public>:listenable(agent) = external {}

    # Signaled when the prop hits a creature, animal, or NPC.
    AIHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the prop hits another prop.
    PropHitEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Moves the prop to its original position.
    (/Fortnite.com/Devices/prop_mover_device:)Reset<public>():void = external {}

    # Begins the prop moving.
    Begin<public>():void = external {}

    # Ends the prop moving.
    End<public>():void = external {}

    # Moves the prop forward based on this device's default configuration, ignoring the prop's previous movement.
    Advance<public>():void = external {}

    # Reverses the prop's moving direction.
    Reverse<public>():void = external {}

    # Sets the total distance (in meters) that the prop will move.
    SetTargetDistance<public>(InDistance:float):void = external {}

    # Returns the total distance (in meters) that the prop will move.
    GetTargetDistance<public>()<transacts>:float = external {}

    # Sets the speed (in meters per second) at which the prop will move to its destination.
    SetTargetSpeed<public>(Speed:float):void = external {}

    # Returns the speed (in meters per second) at which the prop mover will move the prop to its destination.
    GetTargetSpeed<public>()<transacts>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EnabledEvent` | `EnabledEvent<public>:listenable(tuple()) = external {}` | この device が有効になったときに通知する。 |
| `DisabledEvent` | `DisabledEvent<public>:listenable(tuple()) = external {}` | この device が無効になったときに通知する。 |
| `BeganEvent` | `BeganEvent<public>:listenable(tuple()) = external {}` | prop の移動が始まったときに通知する。 |
| `EndedEvent` | `EndedEvent<public>:listenable(tuple()) = external {}` | prop の移動が終わったときに通知する。 |
| `FinishedEvent` | `FinishedEvent<public>:listenable(tuple()) = external {}` | prop が目的地に着いたときに通知する。 |
| `MovementModeChangedEvent` | `MovementModeChangedEvent<public>:listenable(tuple()) = external {}` | prop が向きを変えたときに通知する。 |
| `AgentHitEvent` | `AgentHitEvent<public>:listenable(agent) = external {}` | prop が `agent` に当たったときに通知する。prop が当たった `agent` を送る。 |
| `AIHitEvent` | `AIHitEvent<public>:listenable(tuple()) = external {}` | prop がクリーチャー、動物、NPC に当たったときに通知する。 |
| `PropHitEvent` | `PropHitEvent<public>:listenable(tuple()) = external {}` | prop が別の prop に当たったときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [Reset](Reset.md) | プロップを元の位置へ戻す。 |
| [Begin](Begin.md) | プロップの移動を開始する。 |
| [End](End.md) | プロップの移動を終了する。 |
| [Advance](Advance.md) | プロップの以前の移動を無視して、このデバイスの既定設定に基づいてプロップを前方へ動かす。 |
| [Reverse](Reverse.md) | プロップの移動方向を反転する。 |
| [SetTargetDistance](SetTargetDistance.md) | プロップが移動する合計距離（メートル）を設定する。 |
| [GetTargetDistance](GetTargetDistance.md) | プロップが移動する合計距離（メートル）を返す。 |
| [SetTargetSpeed](SetTargetSpeed.md) | プロップが目的地まで移動する速度（メートル毎秒）を設定する。 |
| [GetTargetSpeed](GetTargetSpeed.md) | プロップが目的地まで移動する速度（メートル毎秒）を返す。 |
