# fort_panning_framing_camera_modifier

> 要約: 対象を、その場で回転してフレーミングするカメラモディファイア。`fort_base_framing_camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by rotating in place.
fort_panning_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
    @editable
    # Whether the camera can rotate laterally (yaw).
    CanYaw<native><public>:logic = external {}

    @editable
    # Whether the camera can rotate vertically (pitch).
    CanPitch<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanYaw` `@editable` | `CanYaw<native><public>:logic = external {}` | Whether the camera can rotate laterally (yaw). |
| `CanPitch` `@editable` | `CanPitch<native><public>:logic = external {}` | Whether the camera can rotate vertically (pitch). |

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（v44.00、直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法、どの fort_* modifier も効かなかった）。

## 実機での挙動
- v44.00: `fort_panning_framing_camera_modifier{} の既定値` → `panning init=t ideal=(0.500000,0.500000) damp=10.000000 low=none reengage=1.000000 disengage=1.000000 anticip=0.000000 dead=(0.200000,0.200000,0.200000,0.200000) soft=(0.050000,0.050000,0.050000,0.050000) targets=0 yaw=t pitch=t`
- v44.00: `panning: 前方右の target で、初回から理想の構図で Evaluate（入力 BasePos・yaw 0）` → `damp=5.000000 low=1.000000 delta=(0.000000,0.000000,0.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- v44.00: `yaw 0 のカメラから Forward 800・Left 400 の entity を panning framing で追う → entity を Left -400 へ動かす` → `start=(-2975,-1999,3800)y-27p0 moved: (-2975,-1999,3800)y-27p0 (0,0,0)y-17p0 (0,0,0)y7p0 (0,0,0)y20p0 (0,0,0)y24p0 (0,0,0)y25p0 (0,0,0)y25p0 (0,0,0)y26p0 (0,0,0)y26p0 (0,0,0)y26p0 (0,0,0)y26p0 (0,0,0)y26p0 settled=(0,0,0)y26p0`
- v44.00: 横へ走るキャラクターを、カメラを動かさずに yaw 0 → 91 まで回して画面に収め続けた。全体 → SceneGraphCameras
