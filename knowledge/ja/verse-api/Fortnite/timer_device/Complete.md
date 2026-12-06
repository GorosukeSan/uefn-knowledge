# timer_device.Complete

> 要約: タイマーをすぐ終わらせる（SuccessEvent）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Completes the timer for `Agent`.
Complete<public>(Agent:agent):void = external {}

# Completes the timer.
Complete<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `Start → Complete → SuccessEvent の回数` → `successEvents=1`
