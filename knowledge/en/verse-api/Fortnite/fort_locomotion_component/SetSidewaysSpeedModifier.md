# fort_locomotion_component.SetSidewaysSpeedModifier

> Summary: fort_locomotion_component.SetSidewaysSpeedModifier
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSidewaysSpeedModifier<native><override>(NewSidewaysSpeedModifier:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetSidewaysSpeedModifier(0.6) → read back SidewaysSpeedModifier → restore` → `before=0.800000 afterSet=0.600000 restored=0.800000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 1.000000 (digest). How values outside this range passed to `SetSidewaysSpeedModifier` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# SidewaysSpeedModifier を設定する（公開フィールド SidewaysSpeedModifier で読める）。
setsidewaysspeedmodifier_example := class(creative_device):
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
            Comp.SetSidewaysSpeedModifier(600.0)
```
