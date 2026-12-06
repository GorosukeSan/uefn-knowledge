# tracker_device.Remove

> 要約: agent からこのトラッカーを外す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes this device from `Agent` (and any `agent`s sharing progress).
Remove<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign(P) → Remove(P) → IsActive[P]` → `activeAfterRemove=false activeAgents=0`
