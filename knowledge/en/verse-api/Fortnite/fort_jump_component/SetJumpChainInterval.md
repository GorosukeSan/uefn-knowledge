# fort_jump_component.SetJumpChainInterval

> Summary: fort_jump_component.SetJumpChainInterval
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetJumpChainInterval<native><public>(NewJumpChainInterval:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_jump_component.SetJumpChainInterval(0.7) → read back JumpChainInterval → restore` → `before=1.000000 afterSet=0.700000 restored=1.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 3600.000000 (digest). How values outside this range passed to `SetJumpChainInterval` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 連続ジャンプとして扱う間隔を設定する。
setjumpchaininterval_example := class(creative_device):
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
            Comp.SetJumpChainInterval(2.0)
```
