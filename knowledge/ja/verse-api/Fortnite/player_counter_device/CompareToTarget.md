# player_counter_device.CompareToTarget

> 要約: 今の人数を目標と比べて CountSucceedsEvent か CountFailsEvent を出す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent` based on the evaluation result.
CompareToTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `目標 1 で 0 人のとき・1 人のときに CompareToTarget → 成功 / 失敗イベントの累計` → `count0:(ok=0,fail=1) afterRegister:(ok=2,fail=1)`
