# projectile_impact_result

> 要約: 弾が当たった場所と相手をまとめた結果です。[fort_projectile_component](../fort_projectile_component/README.md)の`OnImpactEvent`で届きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
`Location`は爆発やデカールを出す位置に、`Normal`はその向きを面にそろえるのに使います。`HitEntity`は、地形のようにentityでない物に当たると`false`になります。相手がいる前提で書かず、必ず`if (Target := Result.HitEntity?)`で取り出してください。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Location` | `(/Verse.org/SpatialMath:)vector3` | 当たった位置。 |
| `Normal` | `(/Verse.org/SpatialMath:)vector3` | 当たった面の向き。 |
| `HitEntity` | `?entity` | 当たった相手。entityでなければ`false`。 |
