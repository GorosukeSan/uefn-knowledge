# objective_device.SetMaxHealth

> 要約: デバイスの最大体力を設定するオーバーライド。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetMaxHealth(2 倍) → GetMaxHealth / GetHealth、元に戻す` → `max 100.000000->200.000000 healthAfter=200.000000`
