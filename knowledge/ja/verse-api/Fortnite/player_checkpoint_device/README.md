# player_checkpoint_device

> 要約: 作動したときに `agent` のスポーン地点を設定するデバイス。`agent` のインベントリを消去することもできる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to set an `agent`'s spawn point when activated. This can also clear the `agent`'s inventory.
player_checkpoint_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is first activated by any `agent`.
    # Sends the `agent` that activated this device.
    FirstActivationEvent<public>:listenable(agent) = external {}

    # Signaled each time a new `agent` activates this device.
    # Sends the `agent` that activated this device.
    FirstActivationPerAgentEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Registers this checkpoint for `Agent`. This sets the respawn point and can clear `Agent`'s inventory depending on this device's settings. Multiple `agent`s can be registered to this device at one time.
    Register<public>(Agent:agent):void = external {}

    # Returns an array of agents that are currently registered to this checkpoint.
    GetRegisteredAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsRegistered<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `FirstActivationEvent` | `FirstActivationEvent<public>:listenable(agent) = external {}` | Signaled when this device is first activated by any `agent`. Sends the `agent` that activated this device. |
| `FirstActivationPerAgentEvent` | `FirstActivationPerAgentEvent<public>:listenable(agent) = external {}` | Signaled each time a new `agent` activates this device. Sends the `agent` that activated this device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Register](Register.md) | Registers this checkpoint for `Agent`. This sets the respawn point and can clear `Agent`'s inventory depending on this d |
| [GetRegisteredAgents](GetRegisteredAgents.md) | Returns an array of agents that are currently registered to this checkpoint. |
| [IsRegistered](IsRegistered.md) | Succeeds when `Agent` is registered to this checkpoint. |

## 実機での挙動
<!-- CHK:BEGIN -->
