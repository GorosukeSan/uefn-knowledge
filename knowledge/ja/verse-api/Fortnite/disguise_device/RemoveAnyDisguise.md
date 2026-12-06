# disguise_device.RemoveAnyDisguise

> 要約: `player` から適用中のディスガイズを解除する。他のディスガイズデバイスやディスガイズキットによるものも含む。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Removes any applied disguise from `player`.
# Includes disguises applied by any disguise device, or by a disguise kit.
RemoveAnyDisguise<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
