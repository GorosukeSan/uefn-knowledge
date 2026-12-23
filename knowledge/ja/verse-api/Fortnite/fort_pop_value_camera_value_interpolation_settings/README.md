# fort_pop_value_camera_value_interpolation_settings

> 要約: 目標値へ即座に切り替える単純な値の補間設定。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A simple value interpolator that immediately "pops" to the target value.
fort_pop_value_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `pop の補間で boom arm を Evaluate → 入力を 1000 前へ飛ばしてもう一度` → `popBoom first=(0.000000,0.000000,0.000000) afterPivotJump=(0.000000,0.000000,1000.000000)`
- 片側だけ確認（v44.00 実機）: `同じ動きで pop` → `start=(300,0,0)y90p0 move: (300,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 | settled=(800,0,0)y90p0`
- 片側だけ確認（v44.00 実機）: `attach + boom arm（Forward -300）の目標を前へ 500 飛ばし、0.1 秒ごとに 20 回読む: pop` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 | settled=(0,0,200)y0p0`
