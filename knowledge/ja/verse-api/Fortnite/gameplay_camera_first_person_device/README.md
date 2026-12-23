# gameplay_camera_first_person_device

> 要約: プレイヤーキャラクターの視点でカメラを更新するデバイス。`gameplay_camera_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to update the camera's viewpoint from the perspective of the player character.
gameplay_camera_first_person_device<public> := class<concrete><final>(gameplay_camera_device):
```

## 挙動のまとめ
- `class<concrete><final>(gameplay_camera_device)`。プレイヤーキャラの視点（一人称）にする（digest）。
- 視点は `fort_character.GetGlobalViewTransform()` で確かめた（プレイヤーの子孫の camera_component の数は、どのデバイスを足しても 1 のまま。デバイスのカメラは Scene Graph の camera_component として見えない）。
- Scene Graph のカメラ（`camera_director_component.AddCamera`）とは別の仕組み。プレイヤーの子孫の camera_component は 1 のまま。
