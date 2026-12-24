# fort_field_of_view_camera_modifier

> 要約: カメラの画角を途中で変えるモディファイアです。`@experimental`なので、公開する島では使えません。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
画角を変えたいだけなら、カメラの`FieldOfView`を直接書き換えます（[perspective_camera_component](../../Verse/perspective_camera_component/README.md)）。こちらは公開する島でも使えます。

このモディファイアが役立つのは、`PostCameraModifiers`に積んで、どのカメラが出ていても同じように画角を変えたいときです。いまは手元で試すだけにとどめます。

## 動きと注意点
- 単位はラジアンで、画面が16:9のときの横の画角です。デフォルトは約1.57（90度）でした（v44.00）。
- digestによると、1〜179度に収めて使われます。遠近のないカメラには効きません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
fort_field_of_view_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @experimental
    @editable
    # Horizontal field of view in radians, specified for an aspect ratio of 16:9, the same as perspective_camera_component's FieldOfView. Clamped between 1 and 179 degrees.
    var FieldOfView<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `FieldOfView` `@editable` | `float` | 横の画角（ラジアン、16:9の画面で）。 |

## 関連
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [カメラの公開可否と選び方](../../../uefn/04_Gameplay_Platform/CameraDevicesForPublishing.md)
