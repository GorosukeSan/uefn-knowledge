# trick_tile_device.DisableAgentContactTrigger

> 要約: `agent` がデバイスに接触したときにトリガーされないようにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables this device from triggering when an `agent` makes contact with the device.
DisableAgentContactTrigger<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
