# disguise_device.RemoveDisguise

> 要約: このデバイスが適用したディスガイズがあれば、`player` から解除する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes the disguise applied by this device, if it exists, from the provided `player`.
RemoveDisguise<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
