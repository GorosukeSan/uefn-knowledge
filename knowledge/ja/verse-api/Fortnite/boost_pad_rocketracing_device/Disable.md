# boost_pad_rocketracing_device.Disable

> 要約: このデバイスを無効にする。無効の間は上を走る Rocket Racing ビークルに影響しない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disable this device. While disabled, this will not affect Rocket Racing Vehicles driving over it.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
