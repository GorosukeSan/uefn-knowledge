# nitro_barrel_spawner_device.SetRespawnDelay

> 要約: バレルがリスポーンするまでの遅延を秒で設定する。遅延のカウントダウン中に設定すると、そのタイマーを上書きする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the delay time to respawn the barrel, clamped between `0.0` and `1000.0` seconds.This will override the delay timer if set during the delay countdown.
SetRespawnDelay<public>(RespawnDelay:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 値は`0.0`から`1000.0`秒の範囲に収められる。
