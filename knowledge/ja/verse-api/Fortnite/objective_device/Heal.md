# objective_device.Heal

> 要約: デバイスを回復するオーバーライド。`float`の回復量または`healing_args`を受け取るオーバーロードがある。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
Heal<override>(Amount:float):void = external {}

Heal<override>(Args:healing_args):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `体力を半分にして Heal(10.0) → Heal(healing_args{Amount := 5.0})` → `half=50.000000 heal10=60.000000 healArgs5=65.000000 healedEvents=2 lastAmount=5.000000`
