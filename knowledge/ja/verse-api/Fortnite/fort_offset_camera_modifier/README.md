# fort_offset_camera_modifier

> 要約: カメラの位置と向きを、決めた分だけずらすモディファイアです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
肩越しに少し横へずらす、上から見下ろす位置に上げる、といった微調整に使います。ずらす量ではなく置く場所を決めたいなら、[fort_set_translation_camera_modifier](../fort_set_translation_camera_modifier/README.md)です。

## 使い方
どの向きを基準にずらすかを`OffsetSpace`で選びます。右肩越しのように「写している向きから見て横」なら`CameraSpace`、いつも真上へ上げるような「ワールドの向き」なら`GlobalSpace`です。

```verse
# 右肩越し。Leftの負が右
fort_offset_camera_modifier:
    TranslationOffset := vector3{Left := -60.0, Up := 20.0}
    OffsetSpace := fort_camera_offset_space.CameraSpace
```

指定しなければ`CameraSpace`になります（v44.00）。

## 動きと注意点
- 積む順番で結果が変わります。`CameraSpace`で前へ100 cmずらす場合、先に積むと元の向きの前へ、[fort_set_rotation_camera_modifier](../fort_set_rotation_camera_modifier/README.md)のあとに積むと、向け直した先の前へ動きます。
- 写している間に外したり足したりしても大丈夫です。v44.00では、0.5〜1秒ほどで画面に反映されました。瞬間に合わせたい演出では、この遅れを見込んでおきます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that offsets the camera in the specified space.
fort_offset_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The translation offset to apply to the camera.
    var TranslationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # The rotation offset to apply to the camera.
    var RotationOffset<native><public>:(/Verse.org/SpatialMath:)rotation = external {}

    @editable
    # The space in which to apply the offset.
    OffsetSpace<native><public>:fort_camera_offset_space = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TranslationOffset` `@editable` | `vector3` | 位置をずらす量（cm）。 |
| `RotationOffset` `@editable` | `rotation` | 向きをずらす量。 |
| `OffsetSpace` `@editable` | `fort_camera_offset_space` | ずらす向きの基準。 |

## 関連
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [fort_camera_offset_space](../fort_camera_offset_space/README.md)
