# fort_field_of_view_camera_modifier

> 要約: Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
fort_field_of_view_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `FieldOfView` `@editable` | `var FieldOfView<native><public>:float = external {}` | Horizontal field of view in radians, specified for an aspect ratio of 16:9, the same as perspective_camera_component's FieldOfView. Clamped between 1 and 179 de |

## 実機での挙動
（未検証）
