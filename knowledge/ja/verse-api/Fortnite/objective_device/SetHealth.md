# objective_device.SetHealth

> 要約: デバイスの現在の体力を設定するオーバーライド。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetHealth(最大の半分) / (最大 + 100) → GetHealth` → `max=100.000000 setHalf=50.000000 setOverMax=100.000000`
