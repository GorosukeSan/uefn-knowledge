# overlord_spire_device.ClearTarget

> 要約: `SetTarget`で設定した標的を解除し、スパイアが通常の狙い方に戻るようにする。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the target set from `SetTarget` and allows the Spire to return to its normal targeting pattern
ClearTarget<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetTarget(option{P}) → TargetChangeEvent を購読して ClearTarget` → `targetChangeEventsOnClear=0`
