# timer_device.SetMaxDuration

> 要約: 最大時間（秒）を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the maximum duration of the timer (in seconds).
SetMaxDuration<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetMaxDuration(20) → GetMaxDuration、元に戻す` → `before=60.000000 after=20.000000`
