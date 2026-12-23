# fort_dolly_framing_camera_modifier

> 要約: 対象を、カメラに対して左右の横レール上を動いてフレーミングするカメラモディファイア。`fort_base_framing_camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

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
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `dolly: 前方右の target を TargetEntities に set、初回から理想の構図で Evaluate（入力 BasePos）` → `targets=1 dead=0.100000 delta=(0.000000,0.000000,0.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- 片側だけ確認（v44.00 実機）: `同じ配置で dolly framing（横も縦も動ける）` → `start=(378,-101,13)y0p0 moved: (378,-101,13)y0p0 (378,-101,13)y0p0 (251,37,0)y0p0 (-55,114,0)y0p0 (-158,139,0)y0p0 (-212,153,0)y0p0 (-220,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 (-221,155,0)y0p0 settled=(-221,155,0)y0p0`
- 確認済み（v44.00 実機、GetGlobalViewTransform と画面）: 横へ走るキャラクターを、向きを変えずにカメラを横へ動かして追った。全体 → SceneGraphCameras
