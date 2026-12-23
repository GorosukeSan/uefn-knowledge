# fort_skydive_component.SetDivingLateralFriction

> Summary: fort_skydive_component.SetDivingLateralFriction
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetDivingLateralFriction<native><public>(NewDivingLateralFriction:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_skydive_component.SetDivingLateralFriction(0.3) → read DivingLateralFriction back → restore` → `before=1.500000 afterSet=0.300000 restored=1.500000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100.000000 (digest). How values outside this range passed to `SetDivingLateralFriction` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# DivingLateralFriction を設定する（公開フィールド DivingLateralFriction で読める）。
setdivinglateralfriction_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_skydive_component]
        then:
            Comp.SetDivingLateralFriction(2.0)
```
