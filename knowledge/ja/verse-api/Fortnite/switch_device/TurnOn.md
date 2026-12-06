# switch_device.TurnOn

> 要約: スイッチをオンにする（TurnedOnEvent が出る）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Turns on this device with `Agent` acting as the instigator of the action.
TurnOn<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetState(false) → TurnedOnEvent を購読して TurnOn(P)` → `turnedOnEvents=1 state=on`
