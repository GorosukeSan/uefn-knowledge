# healthful.SetMaxHealth

> 要約: オブジェクトの最大体力を設定する。値は1.0以上に収められ、現在の体力は新旧の最大体力の比率に応じて増減する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Sets the maximum health state of the object.
# * MaxHealth will be clamped between 1.0 and Inf.
# * Current health state will be scaled up or down based on the scale difference between the old and new MaxHealth state.
SetMaxHealth<public>(MaxHealth:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetMaxHealth(50) → 体力と最大体力 → 戻す` → `before h=100.000000 max=100.000000 | max50 h=50.000000 max=50.000000 | restored h=100.000000 max=100.000000`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# オブジェクトの最大体力を設定する。値は1.0以上に収められ、現在の体力は新旧の最大体力の比率に応じて増減する。
setmaxhealth_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Character.SetMaxHealth(200.0)
```
