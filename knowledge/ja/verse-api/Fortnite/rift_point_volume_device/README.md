# rift_point_volume_device

> 要約: リフトポイントアイテムを管理するボリュームデバイスで、プレイヤーがアイテムを設置できる領域を作り、サーチ＆デストロイ型のゲームプレイを実現する。設置・解除・起爆などのイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# The Rift Point volume is used to interface with and manage the Rift Point item,
# and provides an area that enables players to plant the item to create search and destroy style gameplay.
rift_point_volume_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Sends an event when planting the Rift Point is started, passing in the planting `agent`.
    PlantStartEvent<public>:listenable(agent) = external {}

    # Sends an event when planting the Rift Point is canceled, passing in the planting `agent`.
    PlantCancelEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point is planted, passing in the planting `agent`.
    PlantEvent<public>:listenable(agent) = external {}

    # Sends an event when defusing the Rift Point is started, passing in the defusing `agent`.
    DefuseStartEvent<public>:listenable(agent) = external {}

    # Sends an event when defusing the Rift Point is canceled, passing in the defusing `agent`.
    DefuseCancelEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point is defused, passing in the defusing `agent`.
    DefuseEvent<public>:listenable(agent) = external {}

    # Sends an event when the Rift Point detonates, passing in the planting `agent`.
    DetonateEvent<public>:listenable(agent) = external {}

    # Sends an event when an `agent` enters the volume.
    OnAgentEntered<public>:listenable(agent) = external {}

    # Sends an event when an `agent` exits the volume.
    OnAgentExited<public>:listenable(agent) = external {}

    # Is true when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Enables the device, allowing the Rift Point to be planted.
    Enable<override>():void = external {}

    # Disables the device, preventing the Rift Point from being planted.
    Disable<override>():void = external {}

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PlantStartEvent` | `PlantStartEvent<public>:listenable(agent) = external {}` | Sends an event when planting the Rift Point is started, passing in the planting `agent`. |
| `PlantCancelEvent` | `PlantCancelEvent<public>:listenable(agent) = external {}` | Sends an event when planting the Rift Point is canceled, passing in the planting `agent`. |
| `PlantEvent` | `PlantEvent<public>:listenable(agent) = external {}` | Sends an event when the Rift Point is planted, passing in the planting `agent`. |
| `DefuseStartEvent` | `DefuseStartEvent<public>:listenable(agent) = external {}` | Sends an event when defusing the Rift Point is started, passing in the defusing `agent`. |
| `DefuseCancelEvent` | `DefuseCancelEvent<public>:listenable(agent) = external {}` | Sends an event when defusing the Rift Point is canceled, passing in the defusing `agent`. |
| `DefuseEvent` | `DefuseEvent<public>:listenable(agent) = external {}` | Sends an event when the Rift Point is defused, passing in the defusing `agent`. |
| `DetonateEvent` | `DetonateEvent<public>:listenable(agent) = external {}` | Sends an event when the Rift Point detonates, passing in the planting `agent`. |
| `OnAgentEntered` | `OnAgentEntered<public>:listenable(agent) = external {}` | Sends an event when an `agent` enters the volume. |
| `OnAgentExited` | `OnAgentExited<public>:listenable(agent) = external {}` | Sends an event when an `agent` exits the volume. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsInVolume](IsInVolume.md) | Is true when `Agent` is in the volume. |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the volume. |
| [Enable](Enable.md) | Enables the device, allowing the Rift Point to be planted. |
| [Disable](Disable.md) | Disables the device, preventing the Rift Point from being planted. |
| [IsEnabled](IsEnabled.md) | Succeeds if the component is enabled, fails if it’s disabled. |

## 実機での挙動
<!-- CHK:BEGIN -->
