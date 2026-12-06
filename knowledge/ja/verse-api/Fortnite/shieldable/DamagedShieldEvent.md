# shieldable.DamagedShieldEvent

> 要約: シールドがダメージを受けたときに通知されるイベント。`damage_result` を送る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Signaled when the shield is damaged.
DamagedShieldEvent<public>():listenable(damage_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `シールド 50 にして Damage(20) → DamagedShieldEvent / DamagedEvent の回数` → `shieldDamaged=1 damaged=0 healthAfter=100.000000`
