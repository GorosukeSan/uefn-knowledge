# healing_cactus_device.Grow

> 要約: デバイスが有効なら植物を成長させる。`Infinite Regrowths`が`false`なら`Maximum Regrowths`で回数が制限される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Grows the plant if the device is enabled. If `Infinite Regrowths` is `false`, this is limited by `Maximum Regrowths`.
# If someone is too close, the plant won't grow until they move away.
Grow<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
