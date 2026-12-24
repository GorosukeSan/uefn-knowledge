# guard_awareness_component

> 要約: Fortnite ガードの知覚を管理するコンポーネント。`npc_awareness_component` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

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
| `DetectedObstacle` | `var<private> DetectedObstacle<native><public>:?entity = external {}` | 検出した可能性のある障害物。 |
| `DetectObstacleEvent` | `DetectObstacleEvent<native><public>:listenable(entity) = external {}` | 新しい障害物を検出したときのイベント。 |
| `ForgetObstacleEvent` | `ForgetObstacleEvent<native><public>:listenable(entity) = external {}` | 今の障害物を忘れたときのイベント。 |
| `PrimaryThreat` | `var<private> PrimaryThreat<native><public>:?npc_target_info = external {}` | 最も優先する脅威の情報。 |
| `PrimaryThreatChangeEvent` | `PrimaryThreatChangeEvent<native><public>:listenable(npc_target_info) = external {}` | 最も優先する脅威が変わったときのイベント。 |
| `AlertLevel` | `var<private> AlertLevel<native><public>:guard_alert_level = external {}` | 今の警戒レベル。 |
| `AlertLevelChangeEvent` | `AlertLevelChangeEvent<native><public>:listenable(guard_alert_level) = external {}` | 警戒レベルが変わったときのイベント。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `GetAlertLevel` | 指定した`Target`に対する現在の警戒レベル`guard_alert_level`を返す。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
