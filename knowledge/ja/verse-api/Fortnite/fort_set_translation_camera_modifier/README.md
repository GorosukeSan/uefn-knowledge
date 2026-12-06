# fort_set_translation_camera_modifier

> 要約: カメラが受け取った状態を上書きして、カメラの位置を設定するカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's translation, replacing whatever the camera state arrived with rather than offsetting it. The translation is always in global-space.
fort_set_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Translation` `@editable` | `var Translation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The global-space translation to set on the camera. |
