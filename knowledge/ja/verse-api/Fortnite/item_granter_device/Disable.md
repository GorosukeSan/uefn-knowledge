# item_granter_device.Disable

> 要約: このデバイスを無効にする。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device.
Disable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Disable → GrantItem(P) → ItemGrantedEvent の回数` → `grantWhileDisabled: granted=0 withCount=0 lastCount=-99`
