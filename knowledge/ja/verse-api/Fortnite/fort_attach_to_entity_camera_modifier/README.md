# fort_attach_to_entity_camera_modifier

> 要約: カメラを対象のエンティティにアタッチするカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that attaches the camera to a target entity.
fort_attach_to_entity_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # Entity to attach to.
    var TargetEntity<native><public>:entity = external {}

    @editable
    # Modify the render location to attach to the target's location?
    var ShouldFollowTranslation<native><public>:logic = external {}

    @editable
    # Modify the render rotation to attach to the target's rotation?
    var ShouldFollowOrientation<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TargetEntity` `@editable` | `var TargetEntity<native><public>:entity = external {}` | Entity to attach to. |
| `ShouldFollowTranslation` `@editable` | `var ShouldFollowTranslation<native><public>:logic = external {}` | Modify the render location to attach to the target's location? |
| `ShouldFollowOrientation` `@editable` | `var ShouldFollowOrientation<native><public>:logic = external {}` | Modify the render rotation to attach to the target's rotation? |

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `TargetEntity（位置 BasePos+Left50・yaw60）に両方追従で Evaluate（入力 (1,2,3) yaw0）` → `followBoth loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000) target=(50.000000,2000.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `片方だけ追従（Translation だけ / Orientation だけ）で Evaluate` → `translationOnly loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000) | orientationOnly loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- 片側だけ確認（v44.00 実機）: `追従中に target を動かす・TargetEntity を別の entity に set して Evaluate` → `first=(1.000000,2.000000,3.000000) afterTargetMoved=(1.000000,2.000000,3.000000) afterSwitchTarget=(1.000000,2.000000,3.000000)`
- 片側だけ確認（v44.00 実機）: `シーンに入れていない entity を TargetEntity にして Evaluate` → `targetNotInScene loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- 片側だけ確認（v44.00 実機）: `attach の目標を Left 500・yaw 90 へ飛ばしたときの視点（0.1 秒ごと 12 回。ほかの modifier なし）` → `start=(0,0,0)y0p0 move: (0,0,0)y0p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 | settled=(500,0,0)y90p0`
- 片側だけ確認（v44.00 実機）: `yaw 0 のカメラを、Left 200・yaw 60 の entity に attach（両方 / 位置だけ / 向きだけ）` → `both=(200,0,0)y60p0 translationOnly=(200,0,0)y0p0 orientationOnly=(0,0,0)y60p0`
- 片側だけ確認（v44.00 実機）: ShouldFollowTranslation / ShouldFollowOrientation は別々に効く。全体 → SceneGraphCameras
