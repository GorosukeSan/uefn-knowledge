# disguise_device.Disable

> 要約: このデバイスを無効にし、入力の待ち受けを止める。このデバイスが適用したディスガイズは無効化しても解除されない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables this device, preventing it from listening to inputs.
# Disguises applied by this device are not removed when the device is disabled.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
