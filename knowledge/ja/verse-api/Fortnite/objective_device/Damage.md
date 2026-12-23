# objective_device.Damage

> 要約: デバイスにダメージを与えるオーバーライド。`float`のダメージ量または`damage_args`を受け取るオーバーロードがある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
Damage<override>(Amount:float):void = external {}

Damage<override>(Args:damage_args):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Damage(10.0) → Damage(damage_args{Amount := 5.0})` → `start=100.000000 damage10=90.000000 damageArgs5=85.000000 damagedEvents=2 lastAmount=5.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damage_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Device.Damage(25.0)
        Print("体力 {Device.GetHealth()}")
```
