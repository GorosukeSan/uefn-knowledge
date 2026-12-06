# capture_area_device.Neutralize

> 要約: どのチームの占領でもない状態に戻す（NeutralizeEvent）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears control of this device for all teams.
Neutralize<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GiveControl(P) → NeutralizeEvent を購読して Neutralize → もう一度 GiveControl(P)` → `neutralizeEvents=1 giveControlAgainEvents=1`
