# fort_dolly_framing_camera_modifier

> 要約: 対象を、カメラに対して左右の横レール上を動いてフレーミングするカメラモディファイア。`fort_base_framing_camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by moving along a sideways rail (left/right relative to the camera transform) and optionally also up and down.
fort_dolly_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
    @editable
    # Whether the dolly can move horizontally.
    CanMoveHorizontally<native><public>:logic = external {}

    @editable
    # Whether the dolly can move vertically.
    CanMoveVertically<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanMoveHorizontally` `@editable` | `CanMoveHorizontally<native><public>:logic = external {}` | Whether the dolly can move horizontally. |
| `CanMoveVertically` `@editable` | `CanMoveVertically<native><public>:logic = external {}` | Whether the dolly can move vertically. |

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（v44.00、直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法、どの fort_* modifier も効かなかった）。

## 実機での挙動
- v44.00: `dolly: 前方右の target を TargetEntities に set、初回から理想の構図で Evaluate（入力 BasePos）` → `targets=1 dead=0.100000 delta=(0.000000,0.000000,0.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- v44.00: `同じ配置で dolly framing（横も縦も動ける）` → `start=(378,-101,13)y0p0 moved: (378,-101,13)y0p0 (378,-101,13)y0p0 (251,37,0)y0p0 (-55,114,0)y0p0 (-158,139,0)y0p0 (-212,153,0)y0p0 (-220,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 settled=(-221,155,0)y0p0`
- v44.00: 横へ走るキャラクターを、向きを変えずにカメラを横へ動かして追った。全体 → SceneGraphCameras
