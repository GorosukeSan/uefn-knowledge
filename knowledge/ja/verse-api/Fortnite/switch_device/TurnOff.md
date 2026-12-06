# switch_device.TurnOff

> 要約: スイッチをオフにする（TurnedOffEvent が出る）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Turns off the device with `Agent` acting as the instigator of the action.
TurnOff<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetState(true) → TurnedOffEvent を購読して TurnOff(P)` → `turnedOffEvents=1 state=off`
