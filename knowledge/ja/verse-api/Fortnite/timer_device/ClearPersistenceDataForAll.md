# timer_device.ClearPersistenceDataForAll

> 要約: すべての `agent` について、このデバイスの保存データを消去する。`Agent` を渡さないオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Clears this device's saved data for all `agent`s.
ClearPersistenceDataForAll<public>(Agent:agent):void = external {}

# Clears this device's saved data for all `agent`s.
ClearPersistenceDataForAll<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
