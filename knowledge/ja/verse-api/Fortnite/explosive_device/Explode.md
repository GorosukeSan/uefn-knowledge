# explosive_device.Explode

> 要約: このデバイスを爆発させる。結果の `ExplodedEvent` に `Agent` を instigator として渡す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`.
Explode<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
