# input_trigger_device.Enable

> 要約: このデバイスを有効にする。デバイスの条件を満たすプレイヤーからの入力を受け付ける。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Enables this device.
# An Input Trigger will listen for inputs from players that meet the device requirements.
Enable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
