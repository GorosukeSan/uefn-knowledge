# fort_jump_component.SetJumpChainVelocityScalars

> Summary: fort_jump_component.SetJumpChainVelocityScalars
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetJumpChainVelocityScalars<native><public>(NewJumpChainVelocityScalars:[]float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_jump_component.SetJumpChainVelocityScalars(array{1.0, 1.5}) → read JumpChainVelocityScalars back → restore` → `before=[1.000000,1.000000,0.750000,0.500000,0.250000] afterSet=[1.000000,1.500000] restored=[1.000000,1.000000,0.750000,0.500000,0.250000]`

## Example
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
