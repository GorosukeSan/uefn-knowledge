# gameplay_camera_orbit_device

> 要約: ターゲットを追従し、手動で回転できる視点にカメラを更新するデバイス。`gameplay_camera_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to update the camera's viewpoint to follow the target and be rotated manually.
gameplay_camera_orbit_device<public> := class<concrete><final>(gameplay_camera_device):
```

## 挙動のまとめ
- 固定点の上に積むと、視点は根の近く (−48, 72, −96) になった（プレイヤーを追う）。
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。
- Scene Graph のカメラ（`camera_director_component.AddCamera`）とは別の仕組み。プレイヤーの子孫の camera_component は 1 のまま。
