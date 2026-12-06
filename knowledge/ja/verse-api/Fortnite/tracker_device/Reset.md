# tracker_device.Reset

> 要約: agent の値を初期値に戻す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the progress for `Agent` (and any `agent`s sharing progress).
(/Fortnite.com/Devices/tracker_device:)Reset<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetValue(P, 3) → Reset(P) → GetValue(P)` → `afterReset=0`
