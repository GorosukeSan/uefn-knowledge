# automated_turret_device.SetHealth

> 要約: 体力を設定する（最大体力で頭打ちになるかも見る）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetHealth(最大の半分) / SetHealth(最大 + 100) → GetHealth` → `max=2000.000000 setHalf=1000.000000 setOverMax=2000.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 体力を設定する（最大体力で頭打ちになるかも見る）。
sethealth_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetHealth(100.0)
```
