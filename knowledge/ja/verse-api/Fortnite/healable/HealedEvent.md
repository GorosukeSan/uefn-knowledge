# healable.HealedEvent

> 要約: `healable`オブジェクトが回復を受けたときに通知される。`healing_result`を送る`listenable`を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Signaled when healing is applied to the `healable` object.
HealedEvent<public>():listenable(healing_result)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `体力 50 にして Heal(10) → HealedEvent` → `healedEvents=1`
