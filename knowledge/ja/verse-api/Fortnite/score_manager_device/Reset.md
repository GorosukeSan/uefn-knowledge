# score_manager_device.Reset

> 要約: このデバイスを元の状態に戻す。`Agent` を渡さないオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Resets this device to its original state.
(/Fortnite.com/Devices/score_manager_device:)Reset<public>(Agent:agent):void = external {}

# Resets this device to its original state.
(/Fortnite.com/Devices/score_manager_device:)Reset<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
