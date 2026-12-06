# button_device.SetInteractionTime

> 要約: ボタンの長押し時間（秒）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the duration of the interaction required to activate this device (in seconds).
SetInteractionTime<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `SetInteractionTime(1.5) / SetInteractionText / SetMaxTriggerCount(3) → Get` → `time=1.500000 max=3 remaining=3`
