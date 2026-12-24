# fort_set_translation_camera_modifier

> 要約: カメラの位置を、決めた場所に置き換えるモディファイアです。向きは変えません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
追従カメラを一時的に決めた場所へ移したいときや、カメラの`entity`を動かさずに写す場所だけ変えたいときに使います。最初から動かないカメラなら、`entity`をそこに置くだけで足ります。

## 使い方
```verse
# ワールドの座標で書く
fort_set_translation_camera_modifier{Translation := vector3{Left := 0.0, Up := 800.0, Forward := -400.0}}
```

前に積んだモディファイアの位置は捨てられるので、付いていくモディファイアのあとに積むと追従しなくなります。逆に、あとに積んだモディファイアはこの位置から計算されます。[fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md)を続けて積むと、決めた場所からさらにずれます。

向きも決めたいなら、[fort_set_rotation_camera_modifier](../fort_set_rotation_camera_modifier/README.md)を一緒に積みます。相手の方へ向けたいなら、[fort_panning_framing_camera_modifier](../fort_panning_framing_camera_modifier/README.md)です。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's translation, replacing whatever the camera state arrived with rather than offsetting it. The translation is always in global-space.
fort_set_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The global-space translation to set on the camera.
    var Translation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Translation` `@editable` | `vector3` | 写す位置（ワールドの座標、cm）。 |

## 関連
- [camera_modifier](../../Verse/camera_modifier/README.md)
