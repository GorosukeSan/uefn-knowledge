# fort_offset_camera_modifier

> 要約: 指定した空間でカメラをオフセットするカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TranslationOffset` `@editable` | `var TranslationOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The translation offset to apply to the camera. |
| `RotationOffset` `@editable` | `var RotationOffset<native><public>:(/Verse.org/SpatialMath:)rotation = external {}` | The rotation offset to apply to the camera. |
| `OffsetSpace` `@editable` | `OffsetSpace<native><public>:fort_camera_offset_space = external {}` | The space in which to apply the offset. |

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_offset_camera_modifier{} の既定値と Evaluate` → `default translation=(0.000000,0.000000,0.000000) rotation=(yaw=0.000000,pitch=0.000000,roll=0.000000) space=CameraSpace evaluated=(1.000000,2.000000,3.000000)`
- 片側だけ確認（v44.00 実機）: `Forward+100 を Global / Camera / Pivot の空間で、yaw 90 のカメラ（原点）に Evaluate` → `global=(0.000000,0.000000,0.000000) camera=(0.000000,0.000000,0.000000) pivot=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `RotationOffset yaw10（Camera 空間）で yaw30 を Evaluate → TranslationOffset を set して原点で` → `rot30+10=(yaw=30.000000,pitch=0.000000,roll=0.000000) afterSetUp5=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `set translation (Up100) と offset (Up+5, Global) を順番を変えて汎用 stack で Evaluate` → `setThenOffset=(0.000000,0.000000,0.000000) offsetThenSet=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `出している間に offset を変える（TranslationOffset を set）→ modifier を Cancel で外す（0.15 秒ごと）` → `up100=(0,100,0)y0p0 set300: (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 (0,100,0)y0p0 removed: (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0 (0,300,0)y0p0`
- 片側だけ確認（v44.00 実機）: `出している間に offset（Global Up 300）を Cancel で外す → 0.5 秒ごとに 6 秒読む。別の offset を AddModifier で足す → 0.5 秒ごとに 4 秒` → `up300=(0,300,0)y0p0 removed: (0,300,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 (0,0,0)y0p0 added150: (0,0,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0 (0,150,0)y0p0`
- 確認済み（v44.00 実機、GetGlobalViewTransform と画面）: GlobalSpace の Up 200 で、カメラが 200 上がった。全体 → SceneGraphCameras
- 片側だけ確認（v44.00 実機）: 出している間に Cancel で外す・AddModifier で足すと、0.5〜1 秒で視点に反映された。
