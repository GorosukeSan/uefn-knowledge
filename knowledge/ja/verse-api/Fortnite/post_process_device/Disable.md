# post_process_device.Disable

> 要約: このデバイスを、起動した`Agent`に対してだけ無効にする。`Agent`なしのオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disables this device only for the instigating `Agent`.
Disable<public>(Agent:agent):void = external {}

# Disables this device for all players.
Disable<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
