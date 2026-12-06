# objective_device.DamagedEvent

> 要約: デバイスがダメージを受けたときに通知されるオーバーライド。`damage_result`を送る`listenable`を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
DamagedEvent<override>():listenable(damage_result) = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DamagedEvent() を購読して Damage(3.0)` → `events=1 amount=3.000000`
