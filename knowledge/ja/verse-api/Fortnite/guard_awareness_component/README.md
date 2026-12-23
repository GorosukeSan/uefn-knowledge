# guard_awareness_component

> 要約: Fortnite ガードの知覚を管理するコンポーネント。`npc_awareness_component` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guard perception management
guard_awareness_component<native><public> := class<final_super><epic_internal>(npc_awareness_component):
    # Potentially detected obstacle.
    var<private> DetectedObstacle<native><public>:?entity = external {}

    # Event when a new obstacle is detected.
    DetectObstacleEvent<native><public>:listenable(entity) = external {}

    # Event when the current obstacle was forgotten.
    ForgetObstacleEvent<native><public>:listenable(entity) = external {}

    # Information about the primary threat.
    var<private> PrimaryThreat<native><public>:?npc_target_info = external {}

    # Event when the primary threat has changed.
    PrimaryThreatChangeEvent<native><public>:listenable(npc_target_info) = external {}

    # Current alert level.
    var<private> AlertLevel<native><public>:guard_alert_level = external {}

    # Event when the alert level has changed.
    AlertLevelChangeEvent<native><public>:listenable(guard_alert_level) = external {}

    # Get the current alert level for a specific target.
    GetAlertLevel<native><public>(Target:entity)<reads>:guard_alert_level
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DetectedObstacle` | `var<private> DetectedObstacle<native><public>:?entity = external {}` | Potentially detected obstacle. |
| `DetectObstacleEvent` | `DetectObstacleEvent<native><public>:listenable(entity) = external {}` | Event when a new obstacle is detected. |
| `ForgetObstacleEvent` | `ForgetObstacleEvent<native><public>:listenable(entity) = external {}` | Event when the current obstacle was forgotten. |
| `PrimaryThreat` | `var<private> PrimaryThreat<native><public>:?npc_target_info = external {}` | Information about the primary threat. |
| `PrimaryThreatChangeEvent` | `PrimaryThreatChangeEvent<native><public>:listenable(npc_target_info) = external {}` | Event when the primary threat has changed. |
| `AlertLevel` | `var<private> AlertLevel<native><public>:guard_alert_level = external {}` | Current alert level. |
| `AlertLevelChangeEvent` | `AlertLevelChangeEvent<native><public>:listenable(guard_alert_level) = external {}` | Event when the alert level has changed. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetAlertLevel](GetAlertLevel.md) | Get the current alert level for a specific target. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
