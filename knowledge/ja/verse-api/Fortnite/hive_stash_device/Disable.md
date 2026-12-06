# hive_stash_device.Disable

> 要約: デバイスを無効にし、プレイヤーが操作できないようにする。ダメージによる体力や状態の変化は引き続き適用される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disable the device, preventing players from interacting with it. Changes to health and state, such as those caused by damage, can still be applied.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
