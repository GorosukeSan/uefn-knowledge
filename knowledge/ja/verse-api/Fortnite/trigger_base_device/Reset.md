# trigger_base_device.Reset

> 要約: このデバイスが作動した回数をリセットする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets the number of times this device has been activated. This will set `GetTriggerCountRemaining` back to `0`
(/Fortnite.com/Devices/trigger_base_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
