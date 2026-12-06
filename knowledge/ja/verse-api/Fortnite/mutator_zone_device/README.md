# mutator_zone_device

> 要約: 重力・建築禁止・武器禁止など、カスタムのゲームプレイ効果を適用できるゾーンを指定するデバイス。`effect_volume_device` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to specify a zone where custom gameplay effects can be applied (e.g. gravity, no build, no weapons).
mutator_zone_device<public> := class<concrete><final>(effect_volume_device):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `AgentBeginsEmotingEvent` | `AgentBeginsEmotingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` in this zone begins emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled. Sends the ` |
| `AgentEndsEmotingEvent` | `AgentEndsEmotingEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` in this zone ends emoting. This will not signal if the `agent` is on the *Safe Team* or if *Affects Players* is disabled. Sends the `ag |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters this zone. Sends the `agent` entering this zone. |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits this zone. Sends the `agent` exiting this zone. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [UpdateSelectedClass](UpdateSelectedClass.md) | Updates *Selected Class* to `Agent`'s class. |
| [UpdateSelectedTeam](UpdateSelectedTeam.md) | Updates *Selected Team* to `Agent`'s team. |
| [IsInVolume](IsInVolume.md) | Is true when `Agent` is in the zone. |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the volume. |
