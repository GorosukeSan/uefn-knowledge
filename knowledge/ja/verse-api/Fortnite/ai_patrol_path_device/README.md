# ai_patrol_path_device

> 要約: `guard_spawner_device` で出したガードに巡回行動をさせる経路を作るデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to create patrolling behavior for guards spawned with the `guard_spawner_device`.
ai_patrol_path_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `NodeReachedEvent` | `NodeReachedEvent<public>:listenable(agent) = external {}` | Signaled when a guard reaches this device. |
| `NextNodeUnreachableEvent` | `NextNodeUnreachableEvent<public>:listenable(agent) = external {}` | Signaled when a guard cannot reach the next `ai_patrol_path_device`. |
| `PatrolPathStartedEvent` | `PatrolPathStartedEvent<public>:listenable(agent) = external {}` | Signaled when a guard starts moving on the patrol path. |
| `PatrolPathStoppedEvent` | `PatrolPathStoppedEvent<public>:listenable(agent) = external {}` | Signaled when a guard stops moving on the patrol path. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Assign](Assign.md) | Assign an AI to this patrol path. |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [GoToNextPatrolGroup](GoToNextPatrolGroup.md) | Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*. |
