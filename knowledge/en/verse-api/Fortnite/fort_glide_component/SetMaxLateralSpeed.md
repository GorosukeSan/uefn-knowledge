# fort_glide_component.SetMaxLateralSpeed

> Summary: fort_glide_component.SetMaxLateralSpeed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxLateralSpeed<native><public>(NewMaxLateralSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_glide_component.SetMaxLateralSpeed(1500.0) → read MaxLateralSpeed back → restore` → `before=1800.000000 afterSet=1500.000000 restored=1800.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetMaxLateralSpeed` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 滑空中の横方向の最大速度を設定する。
setmaxlateralspeed_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_glide_component]
        then:
            Comp.SetMaxLateralSpeed(600.0)
```
