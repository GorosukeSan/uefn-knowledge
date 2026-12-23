# fort_double_infinite_impulse_response_camera_value_interpolation_settings

> 要約: 2段の無限インパルス応答フィルターによる値の補間設定。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Double infinite impulse response filter interpolator.
fort_double_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `double IIR を boom arm に渡して Evaluate` → `viaBoom=doubleIIR evaluated=(1.000000,2.000000,3.000000)`
- 片側だけ確認（v44.00 実機）: `同じ動きで double IIR（既定）` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 | settled=(500,0,-300)y0p0`
- 片側だけ確認（v44.00 実機）: `attach + boom arm（Forward -300）の目標を前へ 500 飛ばし、0.1 秒ごとに 20 回読む: double IIR（既定）` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-299)y0p0 (0,0,-298)y0p0 (0,0,-297)y0p0 (0,0,-296)y0p0 (0,0,-295)y0p0 (0,0,-294)y0p0 (0,0,-293)y0p0 (0,0,-292)y0p0 (0,0,-291)y0p0 (0,0,-290)y0p0 (0,0,-289)y0p0 (0,0,-288)y0p0 (0,0,-287)y0p0 (0,0,-286)y0p0 (0,0,-285)y0p0 (0,0,-284)y0p0 (0,0,-283)y0p0 (0,0,-282)y0p0 (0,0,-281)y0p0 | settled=(0,0,-261)y0p0`
