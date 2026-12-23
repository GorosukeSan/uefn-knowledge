# fort_ability_projectile_point

> 要約: `projectile_template` で定義した発射物を発射する、タイムライン上の一点の要素。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
# Fires a projectile defined by a projectile_template.
fort_ability_projectile_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable {}
    # Which projectile to spawn (class handle; defaults to the base template).
    Projectile<native><public>:concrete_subtype(projectile_template) = external {}

    @editable {}
    # Local offset from the spawn socket. Use to nudge the muzzle position/rotation.
    SpawnOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Projectile` `@editable` | `Projectile<native><public>:concrete_subtype(projectile_template) = external {}` | Which projectile to spawn (class handle; defaults to the base template). |
| `SpawnOffset` `@editable` | `SpawnOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | Local offset from the spawn socket. Use to nudge the muzzle position/rotation. |
