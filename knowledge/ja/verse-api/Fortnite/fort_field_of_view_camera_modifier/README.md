# fort_field_of_view_camera_modifier

> 要約: Camera modifier that sets the camera's horizontal field of view, by changing the lens focal length to match the camera's sensor. Orthographic cameras are left unchanged.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `FieldOfView` `@editable` | `var FieldOfView<native><public>:float = external {}` | Horizontal field of view in radians, specified for an aspect ratio of 16:9, the same as perspective_camera_component's FieldOfView. Clamped between 1 and 179 de |

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_field_of_view_camera_modifier{} の既定の FieldOfView と Evaluate 後の焦点距離（入力は既定のレンズ・センサー）` → `defaultFov=1.570796 inFocal=12.000000 outFocal=12.000000 sensor=24.000000`
- 片側だけ確認（v44.00 実機）: `FieldOfView π/2 と π/3 で Evaluate した焦点距離（センサー幅 24mm なら 12 と 20.78）` → `fov90deg focal=12.000000 fov60deg focal=12.000000`
- 片側だけ確認（v44.00 実機）: `FieldOfView 0 / 4.0（229 度）/ 90.0（度のつもり）で Evaluate（1〜179 度に clamp と digest）` → `fov0 focal=12.000000 fov4rad focal=12.000000 fov90(deg-like) focal=12.000000 readBack0=0.000000`
- 片側だけ確認（v44.00 実機）: `Orthographic の camera_state に通したときの焦点距離・FieldOfView を set して読み返し` → `ortho focal=12.000000 afterSet=1.570796 focalAfterSet=12.000000`
