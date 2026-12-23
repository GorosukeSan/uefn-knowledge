# fort_strafe_component.SetTargetLock

> Summary: fort_strafe_component.SetTargetLock
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetTargetLock<native><public>(NewTargetLock:?entity)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetTargetLock(option{T}) → TargetLock → SetTargetLock(false)` → `afterSet=set afterClear=none`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 向き続ける相手（entity）を設定する。false で外す。
settargetlock_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_strafe_component]
        then:
            Comp.SetTargetLock(false)
```
