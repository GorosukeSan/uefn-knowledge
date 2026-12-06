# nitro_barrel_spawner_device.Disable

> 要約: デバイスを無効にしバレルを隠す。既存のバレルは取り除かれ、リスポーンの遅延もリセットされる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables and hides the barrel.Disabling the device will remove an existing barrel and reset the respawn delay.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
