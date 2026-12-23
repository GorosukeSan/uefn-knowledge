# fort_collision_push_camera_modifier

> 要約: ワールドのコリジョンからカメラを押し出すカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that pushes the camera out of world collision.
fort_collision_push_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # Collision will ignore the specified entities only.
    var IgnoreEntities<native><public>:[]entity = external {}

    @editable
    # Collision will ignore the specified entities and all their descendants. If an entity is in both arrays, then this one takes precedence as being in IgnoreEntities doesn't specifically exclude an entity's descendants from being included, it just doesn't add them.
    var IgnoreEntitiesAndDescendants<native><public>:[]entity = external {}

    @editable
    # Global-space offset from the target to the line trace's end.
    var SafeLocationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # Sphere radius to use for collision shape cast.
    var CollisionSphereRadius<native><public>:float = external {}

    @editable
    # Interpolation settings to use when pushing camera out, away from the pivot point.
    PushInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}

    @editable
    # Interpolation settings to use when pulling camera in, towards the pivot point.
    PullInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}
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

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_collision_push_camera_modifier{} の既定値と、空中（BasePos）で Evaluate したときのずれ` → `default ignore=0/0 safe=(0.000000,0.000000,0.000000) radius=10.000000 push=base pull=base evaluatedInAir=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `IgnoreEntities・SafeLocationOffset・CollisionSphereRadius を set して読み返す、立方体の中心で Evaluate` → `ignore=1 safe=(0.000000,10.000000,0.000000) radius=30.000000 insideCube delta=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `attach（entity）+ boom（Forward -600）の間に 100 cm の箱を置く: collision push なし / あり / 箱を IgnoreEntities` → ` k0=(0,0,-600)y0p0 k1=(0,0,-265)y0p0 k2=(0,0,-600)y0p0`
