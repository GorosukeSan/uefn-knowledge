# fort_boom_arm_camera_modifier

> 要約: プレイヤー入力に応じてカメラをヨーとピッチで回転させるカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that can rotate the camera in yaw and pitch based on player input.
fort_boom_arm_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The offset of the boom. Rotation occurs at the base (i.e. before the offset).
    var BoomOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # The maximum amount of forward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then there is no limit.
    var MaxForwardInterpolationFactor<native><public>:float = external {}

    @editable
    # The maximum amount of backward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then there is no limit.
    var MaxBackwardInterpolationFactor<native><public>:float = external {}

    @editable
    # If true, the boom arm's rotation will add to the existing rotation instead of being absolute.
    IsRotationAdditive<native><public>:logic = external {}

    @editable
    # Auto rotation settings
    AutoRotateSettings<native><public>:fort_auto_rotate_camera_modifier_settings = external {}

    @editable
    # Interpolation settings to use for changing the boom length based on its pivot's movements.
    BoomLengthInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BoomOffset` `@editable` | `var BoomOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The offset of the boom. Rotation occurs at the base (i.e. before the offset). |
| `MaxForwardInterpolationFactor` `@editable` | `var MaxForwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of forward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then ther |
| `MaxBackwardInterpolationFactor` `@editable` | `var MaxBackwardInterpolationFactor<native><public>:float = external {}` | The maximum amount of backward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then the |
| `IsRotationAdditive` `@editable` | `IsRotationAdditive<native><public>:logic = external {}` | If true, the boom arm's rotation will add to the existing rotation instead of being absolute. |
| `AutoRotateSettings` `@editable` | `AutoRotateSettings<native><public>:fort_auto_rotate_camera_modifier_settings = external {}` | Auto rotation settings |
| `BoomLengthInterpolationSettings` `@editable` | `BoomLengthInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}` | Interpolation settings to use for changing the boom length based on its pivot's movements. |

## 挙動のまとめ
- 回転は根元で起き、BoomOffset はその後に足される（digest）。プレイヤーの入力で yaw / pitch を回す modifier。
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_boom_arm_camera_modifier{} の既定値と Evaluate（入力 (1,2,3)）` → `default offset=(0.000000,0.000000,0.000000) maxFwd=-1.000000 maxBack=-1.000000 additive=f interp=damper(5.000000) evaluated=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- 片側だけ確認（v44.00 実機）: `BoomOffset (F-300,U+50) で yaw 0 / 90 を Evaluate → BoomOffset を set して` → `yaw0=(0.000000,0.000000,0.000000) yaw90=(0.000000,0.000000,0.000000) afterSet600=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `キャラを yaw 0 に向けてから、yaw 90 のカメラに boom arm（Forward -300・Up 50）: IsRotationAdditive false / true` → `absolute=(0,50,-300)y0p0 additive=(-300,50,0)y-90p0`
- 片側だけ確認（v44.00 実機）: `attach + boom arm（Forward -300）の目標を前へ 500 飛ばし、0.1 秒ごとに 20 回読む: critical damper 3、MaxForward / MaxBackwardInterpolationFactor 0.5` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,50)y0p0 (0,0,71)y0p0 (0,0,83)y0p0 (0,0,106)y0p0 (0,0,117)y0p0 (0,0,136)y0p0 (0,0,144)y0p0 (0,0,158)y0p0 (0,0,163)y0p0 (0,0,173)y0p0 (0,0,177)y0p0 (0,0,183)y0p0 (0,0,186)y0p0 (0,0,188)y0p0 (0,0,191)y0p0 (0,0,194)y0p0 (0,0,195)y0p0 (0,0,196)y0p0 (0,0,197)y0p0 | settled=(0,0,200)y0p0`
- 片側だけ確認（v44.00 実機）: `カメラを 14 秒ずつ切り替えて画面を撮る（FOV・offset・set_rotation・panning・dolly・boom arm と自動回転 4 種。walkd は D を 2.5 秒）` → `done`
- 確認済み（v44.00 実機、GetGlobalViewTransform と画面）: attach の後に Forward -400・Up 100 で、キャラクターの後ろ上から写した。キャラクターが走ると付いて行く。全体 → SceneGraphCameras
