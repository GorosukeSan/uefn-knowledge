# fort_locomotion_component.SetBackwardSpeedModifier

> 要約: BackwardSpeedModifier を設定する（公開フィールド BackwardSpeedModifier で読める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_locomotion_component.SetBackwardSpeedModifier(0.4) → BackwardSpeedModifier を読み返す → 戻す` → `before=0.650000 afterSet=0.400000 restored=0.650000`

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 0.000000・最大 1.000000（digest）。この範囲の外の値を `SetBackwardSpeedModifier` に渡したときの扱いは実機では未確認。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# BackwardSpeedModifier を設定する（公開フィールド BackwardSpeedModifier で読める）。
setbackwardspeedmodifier_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_locomotion_component]
        then:
            Comp.SetBackwardSpeedModifier(600.0)
```
