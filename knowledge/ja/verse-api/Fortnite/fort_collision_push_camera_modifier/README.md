# fort_collision_push_camera_modifier

> 要約: カメラと対象の間に壁が入ったら、壁の手前まで近づけて、めり込みを防ぐモディファイアです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
三人称カメラなど、カメラを後ろへ引く組み合わせの最後に積みます。室内や狭い道がある島では、ほぼ必ず要ります。

## 使い方
追っている本人は壁として数えないように、`IgnoreEntitiesAndDescendants`へ入れておきます。キャラクターの子の`entity`（持ち物など）もまとめて外れます。

```verse
# Targetは追っているキャラクターのentity
fort_collision_push_camera_modifier:
    IgnoreEntitiesAndDescendants := array{Target}
    CollisionSphereRadius := 20.0
```

v44.00で、6 m後ろに引いたカメラとの間に箱を置くと、カメラは箱の手前の2.65 mまで近づきました。箱を`IgnoreEntities`に入れると、6 mのままでした。透けて見えてもよい柵や草は、こうして外しておくと、視点が細かく前後しません。

すべてのカメラに掛けるなら、[camera_director_component](../../Verse/camera_director_component/README.md)の`PostCameraModifiers`に積みます。カメラを切り替えている途中でも、計算が1回で済みます。

## 動きと注意点
- `CollisionSphereRadius`は、壁を調べるときの球の半径です。デフォルトは10 cm（v44.00）。壁の角が画面に入るなら、大きくしてみてください。
- 近づくときは`PullInterpolationSettings`、離れるときは`PushInterpolationSettings`が使われます。近づくのは速く、戻るのはゆっくりにすると、壁の中が映りにくく、動きも落ち着きます。
- 当たり判定のある乗り物などを追うと、接地しているときだけ一人称のように近づくことがあります。対象を`IgnoreEntitiesAndDescendants`に入れたか、まず確かめます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `IgnoreEntities` `@editable` | `[]entity` | 壁として数えない`entity`。子は含まない。 |
| `IgnoreEntitiesAndDescendants` `@editable` | `[]entity` | 壁として数えない`entity`。子孫も含む。 |
| `SafeLocationOffset` `@editable` | `vector3` | 壁を調べる線の終点を、対象からずらす量（ワールドの向き）。 |
| `CollisionSphereRadius` `@editable` | `float` | 壁を調べる球の半径（cm）。 |
| `PushInterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | 対象から離れて戻るときの動き方。 |
| `PullInterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | 対象へ近づくときの動き方。 |

## 関連
- [fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
