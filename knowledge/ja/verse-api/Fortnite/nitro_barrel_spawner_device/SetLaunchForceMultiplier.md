# nitro_barrel_spawner_device.SetLaunchForceMultiplier

> 要約: バレルを打ち上げる力にかける倍率を設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the multiplier applied to the force used when launching.This is clamped between `0.25` and `2.0`.
SetLaunchForceMultiplier<public>(LaunchForceMultiplier:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 値は`0.25`から`2.0`の範囲に収められる。
