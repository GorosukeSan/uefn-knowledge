# fort_camera_value_interpolation_settings

> 要約: カメラモディファイアが、ある値を目標へどう補間するかを制御するための補間設定の基底クラス。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A camera value interpolator allows a camera modifier to control how a given value is interpolated to a given target.
fort_camera_value_interpolation_settings<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `補間設定 6 種を作ってキャストで種類と既定値` → `base=base pop=pop accel=accel(a=1.000000,d=1.000000,max=10.000000) damper=damper(1.000000) iir=IIR diir=doubleIIR`
- 片側だけ確認（v44.00 実機）: boom arm の腕の長さに入れて、補間ごとの動きを 0.1 秒ごとに比べた表がある。全体 → SceneGraphCameras
