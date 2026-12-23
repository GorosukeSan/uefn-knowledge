# projectile_impact_result

> 要約: 発射物が当たったときの結果のペイロード。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Result payload for a projectile impact.
projectile_impact_result<native><public> := struct<concrete>:
    # World-space location of the impact.
    Location<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # World-space surface normal at the impact point.
    Normal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # The entity that was hit, if the impact was against one (false for world geometry).
    HitEntity<native><public>:?entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Location` | `Location<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | World-space location of the impact. |
| `Normal` | `Normal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | World-space surface normal at the impact point. |
| `HitEntity` | `HitEntity<native><public>:?entity = external {}` | The entity that was hit, if the impact was against one (false for world geometry). |
