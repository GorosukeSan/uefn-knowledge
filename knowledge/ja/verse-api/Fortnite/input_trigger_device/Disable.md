# input_trigger_device.Disable

> 要約: このデバイスを無効にする。無効の間は入力を受け付けず、HUDにも表示されない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables this device.
# A disabled Input Trigger will not listen for inputs
# and will never show on the HUD.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
