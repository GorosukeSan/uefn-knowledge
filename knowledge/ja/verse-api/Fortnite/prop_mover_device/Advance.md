# prop_mover_device.Advance

> 要約: プロップの以前の移動を無視して、このデバイスの既定設定に基づいてプロップを前方へ動かす。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Moves the prop forward based on this device's default configuration, ignoring the prop's previous movement.
Advance<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
