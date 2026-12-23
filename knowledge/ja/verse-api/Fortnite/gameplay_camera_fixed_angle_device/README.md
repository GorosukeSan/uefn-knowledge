# gameplay_camera_fixed_angle_device

> 要約: 固定した角度に基づいてカメラの視点と回転を更新するデバイス。`gameplay_camera_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to update the camera’s current viewpoint and rotation based on a fixed angle.
gameplay_camera_fixed_angle_device<public> := class<concrete><final>(gameplay_camera_device):
```

## 挙動のまとめ
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。
- Scene Graph のカメラ（`camera_director_component.AddCamera`）とは別の仕組み。プレイヤーの子孫の camera_component は 1 のまま。
