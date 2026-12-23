# fort_strafeable.SetBackwardSpeedModifier

> 要約: fort_strafeable.SetBackwardSpeedModifier
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetBackwardSpeedModifier<public>(NewBackwardSpeedModifier:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_strafeable として受けて Set（0.5, 0.25）・（-1, 3）→ 読み返し → 戻す。プレイヤーの locomotion / crouch と、fort_player_character{} の locomotion` → `player loco default=(0.800000,0.650000) set(0.5,0.25)=(0.500000,0.250000) set(-1,3)=(0.000000,1.000000) restored=(0.800000,0.650000) | player crouch default=(0.800000,0.650000) set(0.5,0.25)=(0.500000,0.250000) set(-1,3)=(0.000000,1.000000) restored=(0.800000,0.650000) | template loco default=(0.800000,0.650000) set(0.5,0.25)=(0.500000,0.250000) set(-1,3)=(0.000000,1.000000) restored=(0.800000,0.650000)`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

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
