# fort_infinite_impulse_response_camera_value_interpolation_settings

> 要約: 無限インパルス応答フィルターによる値の補間設定。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Infinite impulse response filter interpolator.
fort_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IIR と double IIR・pop と accel の間のキャスト` → `iirIsDouble=f doubleIsIir=f popIsAccel=f`
- 片側だけ確認（v44.00 実機）: `同じ動きで IIR（既定）` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 | settled=(500,0,-300)y0p0`
- 片側だけ確認（v44.00 実機）: `attach + boom arm（Forward -300）の目標を前へ 500 飛ばし、0.1 秒ごとに 20 回読む: IIR（既定）` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-268)y0p0 (0,0,-209)y0p0 (0,0,-183)y0p0 (0,0,-158)y0p0 (0,0,-113)y0p0 (0,0,-93)y0p0 (0,0,-56)y0p0 (0,0,-39)y0p0 (0,0,-10)y0p0 (0,0,17)y0p0 (0,0,29)y0p0 (0,0,40)y0p0 (0,0,60)y0p0 (0,0,69)y0p0 (0,0,85)y0p0 (0,0,100)y0p0 (0,0,106)y0p0 (0,0,112)y0p0 (0,0,123)y0p0 | settled=(0,0,191)y0p0`
