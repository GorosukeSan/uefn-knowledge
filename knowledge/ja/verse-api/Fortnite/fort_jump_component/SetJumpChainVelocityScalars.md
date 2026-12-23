# fort_jump_component.SetJumpChainVelocityScalars

> 要約: 連続ジャンプごとの速度倍率を `[]float` で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetJumpChainVelocityScalars<native><public>(NewJumpChainVelocityScalars:[]float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_jump_component.SetJumpChainVelocityScalars(array{1.0, 1.5}) → JumpChainVelocityScalars を読み返す → 戻す` → `before=[1.000000,1.000000,0.750000,0.500000,0.250000] afterSet=[1.000000,1.500000] restored=[1.000000,1.000000,0.750000,0.500000,0.250000]`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 連続ジャンプごとの速度倍率を `[]float` で設定する。
setjumpchainvelocityscalars_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_jump_component]
        then:
            Comp.SetJumpChainVelocityScalars(array{1.0, 0.8})
```
