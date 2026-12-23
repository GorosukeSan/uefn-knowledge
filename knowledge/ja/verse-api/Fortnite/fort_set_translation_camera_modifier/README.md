# fort_set_translation_camera_modifier

> 要約: カメラが受け取った状態を上書きして、カメラの位置を設定するカメラモディファイア。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's translation, replacing whatever the camera state arrived with rather than offsetting it. The translation is always in global-space.
fort_set_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The global-space translation to set on the camera.
    var Translation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Translation` `@editable` | `var Translation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The global-space translation to set on the camera. |

## 挙動のまとめ
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_set_translation_camera_modifier{} の既定の Translation と Evaluate（入力 (1,2,3)）` → `defaultTranslation=(0.000000,0.000000,0.000000) evaluated=(1.000000,2.000000,3.000000)`
- 片側だけ確認（v44.00 実機）: `Translation (10,20,30) で Evaluate（入力 (1,2,3)・yaw 45）` → `loc=(1.000000,2.000000,3.000000) rot=(yaw=45.000000,pitch=0.000000,roll=0.000000)`
- 片側だけ確認（v44.00 実機）: `Translation を set で変えて読み返す・汎用 stack に積んで Evaluate` → `afterSet=(0.000000,700.000000,0.000000) viaStack=(0.000000,0.000000,0.000000)`
- 片側だけ確認（v44.00 実機）: `基準の位置のカメラに set_translation（基準から Up 300・Forward -200）を積んで画面に出す。さらに offset（Global Left 50）を後ろに積む` → `setOnly=(0,300,-200)y90p0 setThenOffset=(50,300,-200)y90p0`
- 片側だけ確認（v44.00 実機）: 画面に出しているカメラでは、位置だけが指定の値になり、向きは変わらない。後ろに積んだ offset はその位置に足される。
- 片側だけ確認（v44.00 実機）: 画面に出していないカメラの CameraModifiers に積んで Evaluate を呼ぶと、その処理が返らず、セッションが切れた（2 回。1 件だけ流しても同じ）。画面に出すカメラに積むだけなら普通に働く。Verse から Evaluate を呼ばないこと。
