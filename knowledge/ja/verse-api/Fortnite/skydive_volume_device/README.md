# skydive_volume_device

> 要約: プレイヤーをスカイダイブ状態にするゾーンを作るデバイス。`effect_volume_device` を継承し、押し出す力や打ち上げ速度を設定でき、入退場やゾーン占有のイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a zone where players are put into a skydive state. Can customize the amount of force used to push the player, and how fast players are launched into the air. The direction of the push is in relation to the device, so you can rotate and overlap several devices, then use variable speeds to create pneumatic tubes that propel players in different directions. You can even create unique traversal (traveling) options, where players can use these zones to reach places on your island they couldn't reach any other way.
skydive_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Signaled when an `agent` enters the volume.
    # Sends the `agent` that entered the volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the volume.
    # Sends the `agent` that exited the volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when the zone changes from empty to occupied.
    # Sends the `agent` that entered the volume.
    ZoneOccupiedEvent<public>:listenable(agent) = external {}

    # Signaled when the zone changes from occupied to empty.
    # Sends the `agent` that last left the volume.
    ZoneEmptiedEvent<public>:listenable(agent) = external {}

    # Enables volume locking which prevents users from leaving the volume once they've entered.
    EnableVolumeLocking<public>():void = external {}

    # Disables volume locking which prevents users from leaving the volume once they've entered.
    DisableVolumeLocking<public>():void = external {}

    # Is true when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters the volume. Sends the `agent` that entered the volume. |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits the volume. Sends the `agent` that exited the volume. |
| `ZoneOccupiedEvent` | `ZoneOccupiedEvent<public>:listenable(agent) = external {}` | Signaled when the zone changes from empty to occupied. Sends the `agent` that entered the volume. |
| `ZoneEmptiedEvent` | `ZoneEmptiedEvent<public>:listenable(agent) = external {}` | Signaled when the zone changes from occupied to empty. Sends the `agent` that last left the volume. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [EnableVolumeLocking](EnableVolumeLocking.md) | Enables volume locking which prevents users from leaving the volume once they've entered. |
| [DisableVolumeLocking](DisableVolumeLocking.md) | Disables volume locking which prevents users from leaving the volume once they've entered. |
| [IsInVolume](IsInVolume.md) | Is true when `Agent` is in the volume. |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the volume. |

## 実機での挙動
<!-- CHK:BEGIN -->
