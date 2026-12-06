# damageable.DamagedEvent

> 要約: `damageable` オブジェクトにダメージが与えられたときに通知される。`damage_result` を送る `listenable`。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Signaled when damage is applied to the `damageable` object.
DamagedEvent<public>():listenable(damage_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `体力 100 で Damage(10) → DamagedEvent` → `damagedEvents=1 healthAfterDamage10=90.000000`
