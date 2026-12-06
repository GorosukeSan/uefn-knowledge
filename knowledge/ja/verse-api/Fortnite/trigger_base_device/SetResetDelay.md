# trigger_base_device.SetResetDelay

> 要約: 再び発動できるまでの秒数 / 発動を伝えるまでの遅れ。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the time (in seconds) after triggering, before the device can be triggered again (if `MaxTrigger` count allows).
SetResetDelay<public>(Time:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `SetResetDelay(1.5) / SetTransmitDelay(0.25) → Get` → `reset=1.500000 transmit=0.250000`
