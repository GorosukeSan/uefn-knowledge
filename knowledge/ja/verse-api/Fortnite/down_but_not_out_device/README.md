# down_but_not_out_device

> 要約: 「ダウン状態（回復可能）」を、健康状態と退場の間でカスタマイズ、または無効化するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to customize (or prevent) the 'down but not out' player state between 'healthy' and 'removed from game'.
down_but_not_out_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is set to the `down but not out` player state.
    # Sends the `agent` that was downed.
    AgentDownedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is picked up.
    # Sends the `agent` that was picked up.
    AgentPickedUpEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is dropped.
    # Sends the `agent` that was dropped.
    AgentDroppedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is thrown.
    # Sends the `agent` that was thrown.
    AgentThrownEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is revived.
    # Sends the `agent` that was revived.
    AgentRevivedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` is the aggressor of a shake down.
    # Sends the `agent` that is the aggressor.
    ShakeDownEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` is the victim of a shake down.
    # Sends the `agent` that is the victim.
    ShakenDownEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the `Agent` to the `down but not out` player state.
    Down<public>(Agent:agent):void = external {}

    # Sets the `Agent` to the `healthy` player state if they are in the `down but not out` player state.
    Revive<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentDownedEvent` | `AgentDownedEvent<public>:listenable(agent) = external {}` | `agent` が `down but not out` のプレイヤー状態になったときに通知する。ダウンした `agent` を渡す。 |
| `AgentPickedUpEvent` | `AgentPickedUpEvent<public>:listenable(agent) = external {}` | `down but not out` のプレイヤー状態の `agent` が担ぎ上げられたときに通知する。担ぎ上げられた `agent` を渡す。 |
| `AgentDroppedEvent` | `AgentDroppedEvent<public>:listenable(agent) = external {}` | `down but not out` のプレイヤー状態の `agent` が降ろされたときに通知する。降ろされた `agent` を渡す。 |
| `AgentThrownEvent` | `AgentThrownEvent<public>:listenable(agent) = external {}` | `down but not out` のプレイヤー状態の `agent` が投げられたときに通知する。投げられた `agent` を渡す。 |
| `AgentRevivedEvent` | `AgentRevivedEvent<public>:listenable(agent) = external {}` | `down but not out` のプレイヤー状態の `agent` が蘇生されたときに通知する。蘇生された `agent` を渡す。 |
| `ShakeDownEvent` | `ShakeDownEvent<public>:listenable(agent) = external {}` | `agent` がシェイクダウンを仕掛ける側になったときに通知する。仕掛けた側の `agent` を渡す。 |
| `ShakenDownEvent` | `ShakenDownEvent<public>:listenable(agent) = external {}` | `agent` がシェイクダウンを受ける側になったときに通知する。受けた側の `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Down` | `Agent` を「ダウン状態（down but not out）」にする。 |
| `Revive` | `Agent` が「ダウン状態（down but not out）」なら健康な状態に戻す。 |
