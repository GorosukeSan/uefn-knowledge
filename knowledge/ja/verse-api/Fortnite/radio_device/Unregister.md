# radio_device.Unregister

> 要約: 以前に登録された指定の `Agent` を、ラジオがオーディオを再生する対象から外す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes the specified agent as a target for the Radio to play audio from if previously Registered
Unregister<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
