# fort_set_rotation_camera_modifier

> 要約: カメラの向きを、決めた向きに置き換えるモディファイアです。位置は変えません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
見下ろしや横スクロールのように、対象に付いていきながら写す向きは変えたくないときに使います。向きを少し足すだけなら[fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md)の`RotationOffset`です。

## 使い方
真下を写す見下ろしカメラなら、「付いていく → 向きを決める → 引く」の順に積みます。

```verse
# Followはfort_attach_to_entity_camera_modifier
# 2つ目の値が上下の角度で、負の値が下向き
DownRotation := MakeRotationFromYawPitchRollDegrees(0.0, -90.0, 0.0)
LookDown := fort_set_rotation_camera_modifier{Rotation := DownRotation}
Camera.CameraModifiers.AddModifier(Follow)
Camera.CameraModifiers.AddModifier(LookDown)
# 下を向いたあとなので、カメラから見た後ろ＝上空へ引く
PullUp := fort_offset_camera_modifier{TranslationOffset := vector3{Forward := -1200.0}}
Camera.CameraModifiers.AddModifier(PullUp)
```

向きを決めるモディファイアを最後に積むと、`CameraSpace`でのずらしは元の向きで計算されたあとになるので、思った場所へ引けません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's rotation, replacing whatever the camera state arrived with rather than offsetting it. The rotation is always in global-space.
fort_set_rotation_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The global-space rotation to set on the camera.
    var Rotation<native><public>:(/Verse.org/SpatialMath:)rotation = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Rotation` `@editable` | `rotation` | 写す向き（ワールドの向き）。 |

## 関連
- [camera_modifier](../../Verse/camera_modifier/README.md)
