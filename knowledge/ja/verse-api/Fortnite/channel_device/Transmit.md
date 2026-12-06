# channel_device.Transmit

> 要約: `ReceivedTransmitEvent` を呼び出す。`Agent` を instigator として渡せる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
Transmit<public>(Agent:?agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
