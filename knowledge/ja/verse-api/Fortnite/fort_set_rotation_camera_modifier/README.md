# fort_set_rotation_camera_modifier

> 要約: カメラが受け取った状態を上書きして、カメラの回転を設定するカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Rotation` `@editable` | `var Rotation<native><public>:(/Verse.org/SpatialMath:)rotation = external {}` | The global-space rotation to set on the camera. |

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_set_rotation_camera_modifier{} の既定の Rotation と Evaluate（入力 yaw 30）` → `defaultRotation=(yaw=0.000000,pitch=0.000000,roll=0.000000) evaluatedRot=(yaw=30.000000,pitch=0.000000,roll=0.000000) loc=(1.000000,2.000000,3.000000)`
- 片側だけ確認（v44.00 実機）: `Rotation yaw90 pitch-20 で Evaluate → set で yaw-45 にしてもう一度` → `set90/-20=(yaw=30.000000,pitch=0.000000,roll=0.000000) loc=(1.000000,2.000000,3.000000) afterSetMinus45=(yaw=30.000000,pitch=0.000000,roll=0.000000)`
- 片側だけ確認（v44.00 実機）: `yaw 90 のカメラに set_rotation（yaw 0）と offset（Forward 100、CameraSpace）を、順番を変えて積む` → `offsetThenSetRot=(-100,0,0)y0p0 setRotThenOffset=(0,0,100)y0p0`
- 確認済み（v44.00 実機、GetGlobalViewTransform と画面）: カメラの位置はそのままで、向きだけ指定の yaw 90 になった。全体 → SceneGraphCameras
