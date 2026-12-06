# fort_collision_push_camera_modifier

> 要約: ワールドのコリジョンからカメラを押し出すカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that pushes the camera out of world collision.
fort_collision_push_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `IgnoreEntities` `@editable` | `var IgnoreEntities<native><public>:[]entity = external {}` | Collision will ignore the specified entities only. |
| `IgnoreEntitiesAndDescendants` `@editable` | `var IgnoreEntitiesAndDescendants<native><public>:[]entity = external {}` | Collision will ignore the specified entities and all their descendants. If an entity is in both arrays, then this one takes precedence as being in IgnoreEntitie |
| `SafeLocationOffset` `@editable` | `var SafeLocationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | Global-space offset from the target to the line trace's end. |
| `CollisionSphereRadius` `@editable` | `var CollisionSphereRadius<native><public>:float = external {}` | Sphere radius to use for collision shape cast. |
| `PushInterpolationSettings` `@editable` | `PushInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use when pushing camera out, away from the pivot point. |
| `PullInterpolationSettings` `@editable` | `PullInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use when pulling camera in, towards the pivot point. |
