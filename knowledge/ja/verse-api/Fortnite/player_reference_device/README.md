# player_reference_device

> 要約: 撃破数や被撃破数などの `agent` の統計を、他のデバイスや `agent` に中継するデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to relay `agent` statistics to other devices and `agent`s. Can transmit statistics such as elimination count, eliminated count, or scores when certain conditions are met. Can also project a hologram of the `agent` and display text that can be altered in various positions and curvatures.
player_reference_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated.
    # Sends the `agent` stored in the device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when a stat tracked by this device is updated.
    # Sends the `agent` stored in the device.
    TrackedStatChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is updated.
    # Sends the new `agent` stored in the device.
    AgentUpdatedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this fails to be updated.
    # Sends the `agent` that attempted to be stored in this device.
    AgentUpdateFailsEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is replaced.
    # Sends the new `agent` stored in the device.
    AgentReplacedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Ends the round/game.
    Activate<public>():void = external {}

    # Registers `Agent` as the `agent` being tracked by this device.
    Register<public>(Agent:agent):void = external {}

    # Clears the state of this device.
    Clear<public>():void = external {}

    # Is true when `Agent` is the player being referenced by the device.
    IsReferenced<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns the `agent` currently referenced by the device.
    GetAgent<public>():?agent = external {}

    # Returns the stat value that this device is currently tracking
    GetStatValue<public>():int = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | この device が作動したときに通知する。device に保持している `agent` を送る。 |
| `TrackedStatChangedEvent` | `TrackedStatChangedEvent<public>:listenable(agent) = external {}` | この device が追跡している統計が更新されたときに通知する。device に保持している `agent` を送る。 |
| `AgentUpdatedEvent` | `AgentUpdatedEvent<public>:listenable(agent) = external {}` | この device が追跡している `agent` が更新されたときに通知する。device に保持された新しい `agent` を送る。 |
| `AgentUpdateFailsEvent` | `AgentUpdateFailsEvent<public>:listenable(agent) = external {}` | この device が追跡する `agent` の更新に失敗したときに通知する。device に保持しようとした `agent` を送る。 |
| `AgentReplacedEvent` | `AgentReplacedEvent<public>:listenable(agent) = external {}` | この device が追跡している `agent` が置き換えられたときに通知する。device に保持された新しい `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [Activate](Activate.md) | ラウンドまたはゲームを終了する。 |
| [Register](Register.md) | `Agent`をこのデバイスが追跡する`agent`として登録する。 |
| [Clear](Clear.md) | このデバイスの状態を消去する。 |
| [IsReferenced](IsReferenced.md) | `Agent`がデバイスの参照しているプレイヤーなら成功する（`<decides>`）。 |
| [GetAgent](GetAgent.md) | デバイスが現在参照している`agent`を`?agent`で返す。 |
| [GetStatValue](GetStatValue.md) | デバイスが現在追跡しているスタット値を`int`で返す。 |
