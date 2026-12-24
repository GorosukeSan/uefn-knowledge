# npc_target_info

> 要約: 知覚した対象についての情報。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Information about a perceived target.
npc_target_info<native><public> := class<epic_internal>:
    # The entity that was detected.
    Target<native><public>:entity

    # True if the target can be seen.
    var<private> HasLineOfSight<native><public>:logic

    # Attitude toward this target.
    var<private> Attitude<native><public>:team_attitude

    # Last known position of this target.
    var<private> LastKnownPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}

    OnUpdateEvent<native><public>:listenable(tuple()) = external {}
```

- `@available {MinUploadedAtFNVersion := 3900}`（v39.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Target` | `Target<native><public>:entity` | 検出されたentity。 |
| `HasLineOfSight` | `var<private> HasLineOfSight<native><public>:logic` | 対象が見える場合はtrue。 |
| `Attitude` | `var<private> Attitude<native><public>:team_attitude` | この対象に対する態度。 |
| `LastKnownPosition` | `var<private> LastKnownPosition<public>:(/Verse.org/SpatialMath:)vector3 = external {}` | この対象が最後に確認された位置。 |
| `OnUpdateEvent` | `OnUpdateEvent<native><public>:listenable(tuple()) = external {}` |  |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
