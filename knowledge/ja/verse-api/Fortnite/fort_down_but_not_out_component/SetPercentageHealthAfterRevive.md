# fort_down_but_not_out_component.SetPercentageHealthAfterRevive

> 要約: 蘇生後に回復する体力の割合を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetPercentageHealthAfterRevive<native><public>(NewPercentageHealthAfterRevive:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_down_but_not_out_component.SetPercentageHealthAfterRevive(0.5) → PercentageHealthAfterRevive を読み返す → 戻す` → `before=30.000002 afterSet=0.500000 restored=30.000002`

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 0.000000・最大 100.000000（digest）。この範囲の外の値を `SetPercentageHealthAfterRevive` に渡したときの扱いは実機では未確認。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 蘇生後に回復する体力の割合を設定する。
setpercentagehealthafterrevive_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_down_but_not_out_component]
        then:
            Comp.SetPercentageHealthAfterRevive(1.0)
```
