# automated_turret_device.HealedEvent

> 要約: 回復したときに healing_result を送るイベントを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
HealedEvent<override>():listenable(healing_result) = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `満タンで Heal(10) と、半分で Heal(10) の HealedEvent` → `healAtFull events=1 | healAtHalf events=2 amount=10.000000`
- 片側だけ確認（v44.00 実機）: `満タンのまま healing_args と 0.0 で Heal し、HealedEvent の回数と量を見る` → `atFull args5: events=1 amount=0.000000 | then Heal(0.0): events=1 amount=0.000000 health=1727.000000`
- 片側だけ確認（v44.00 実機）: `半分の体力に最大の 2 倍を Heal（過剰回復）し、イベントの量と最終体力を見る` → `overheal from half by 4000.000000: events=1 amount=1000.000000 finalHealth=1937.000000 max=2000.000000`
<!-- CHK:BEGIN -->

## 注意点
- 満タンの状態で Heal(10) しても HealedEvent は 1 回出た。Heal(0.0) でも出た。
- 半分の体力に最大の 2 倍を Heal すると、イベントの量は欠けていた分（1000）で、体力は最大で止まった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# タレットが回復したときに知らせるイベント。
healedevent_example := class(creative_device):
    @editable
    Turret:automated_turret_device = automated_turret_device{}

    OnBegin<override>()<suspends>:void =
        Turret.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("タレットが回復した")
```
