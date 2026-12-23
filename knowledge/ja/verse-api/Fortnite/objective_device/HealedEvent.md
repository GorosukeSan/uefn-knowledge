# objective_device.HealedEvent

> 要約: デバイスが回復を受けたときに通知されるオーバーライド。`healing_result`を送る`listenable`を返す。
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
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

healedevent_example := class(creative_device):
    @editable
    Device:objective_device = objective_device{}

    OnBegin<override>()<suspends>:void =
        Device.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("目標が回復した")
```
