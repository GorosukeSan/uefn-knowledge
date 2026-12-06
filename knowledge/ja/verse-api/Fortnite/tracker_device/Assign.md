# tracker_device.Assign

> 要約: agent にこのトラッカーを割り当てる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Assigns the device to `Agent` (and any `agent`s sharing progress).
Assign<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Assign(P) の前後で IsActive[P]・GetActiveAgents の数` → `activeBefore=true afterAssign=true activeAgents=1`

## 注意点
- Assign の前から IsActive[P] は true だった。
