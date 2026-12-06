# disguise_device.ApplyDisguise

> 要約: `player` にディスガイズを適用する。デバイスのフィルターを通らない場合や、別のディスガイズがあり *Stomp Existing Disguise* が false の場合は適用されない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Applies the disguise to the provided `player`.
# If the provided `player` does not pass the device's filter settings, or if another disguise is already present and the device's *Stomp Existing Disguise* option is set to false, the disguise will not be applied.
ApplyDisguise<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
