# tracker_device.LoadForAll

> 要約: 有効なすべての `agent` の追跡中の進捗を読み込む。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Loads tracked progress for all valid `agent`s. Only valid if *Use Persistence* is set to *Use*.
LoadForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- *Use Persistence* が *Use* のときのみ有効。
