# automated_turret_device.SetMaxHealth

> 要約: 最大体力を設定する。現在体力は、最大に対する割合を保って変わる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetMaxHealth(2 倍) / SetMaxHealth(10) → GetMaxHealth と GetHealth` → `max=2000.000000->4000.000000 healthAfter=4000.000000 | max10 health=10.000000`
- 片側だけ確認（v44.00 実機）: `体力を半分にしてから最大を 2 倍・1/4 に変え、満タンでないときの現在体力の動きを見る` → `half=1000.000000 | max x2: max=4000.000000 health=2000.000000 | max /4: max=500.000000 health=250.000000`
<!-- CHK:BEGIN -->

## 注意点
- 満タンの状態で最大体力を 4000 にすると現在体力も 4000 になり、10 にすると現在体力も 10 になった（割合 1 のまま）。
- 半分の体力で最大を 2 倍にすると現在体力も 2 倍、1/4 にすると現在体力も 1/4 になった（割合 0.5 のまま）。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 最大体力を設定する。現在体力は、最大に対する割合を保って変わる。
setmaxhealth_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMaxHealth(200.0)
```
