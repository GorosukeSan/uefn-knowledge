# tracker_device.Save

> 要約: `Agent` の追跡中の進捗を保存する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Saves tracked progress for `Agent`. Only valid if *Use Persistence* is set to *Use*.
Save<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- *Use Persistence* が *Use* のときのみ有効。
