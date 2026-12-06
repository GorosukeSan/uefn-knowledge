# capture_area_device.ActivateObjectivePulse

> 要約: 目標を示す光の波（パルス）を出す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates the objective pulse for this device.
ActivateObjectivePulse<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ActivateObjectivePulse` → `no error`
