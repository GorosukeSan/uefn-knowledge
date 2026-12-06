# item_remover_device.Remove

> 要約: `Agent`のインベントリからアイテムを取り除く。取り除く対象は*Affected Items*で設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Remove items from `Agent`s inventory. The items that are removed can be configured using *Affected Items*.
Remove<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
