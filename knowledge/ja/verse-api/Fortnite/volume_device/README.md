# volume_device

> 要約: エージェントがボリュームに出入りするのを追跡するデバイス。`AgentEntersEvent`・`AgentExitsEvent` に加え、プロップの出入りのイベントも持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to track when agents enter and exit a volume.
volume_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters the device volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the device volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when an `creative_prop` entered the device volume.
    PropEnterEvent<public>:listenable(creative_prop) = external {}

    # Signaled when an `creative_prop` exited the device volume.
    PropExitEvent<public>:listenable(creative_prop) = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters the device volume. |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits the device volume. |
| `PropEnterEvent` | `PropEnterEvent<public>:listenable(creative_prop) = external {}` | Signaled when an `creative_prop` entered the device volume. |
| `PropExitEvent` | `PropExitEvent<public>:listenable(creative_prop) = external {}` | Signaled when an `creative_prop` exited the device volume. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the volume. |
| [IsInVolume](IsInVolume.md) | Succeeds when `Agent` is in the volume. |

## 実機での挙動
<!-- CHK:BEGIN -->
