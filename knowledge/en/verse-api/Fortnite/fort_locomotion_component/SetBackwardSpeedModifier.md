# fort_locomotion_component.SetBackwardSpeedModifier

> Summary: fort_locomotion_component.SetBackwardSpeedModifier
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetBackwardSpeedModifier<native><override>(NewBackwardSpeedModifier:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetBackwardSpeedModifier(0.4) → read BackwardSpeedModifier back → restore` → `before=0.650000 afterSet=0.400000 restored=0.650000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 1.000000 (digest). How values outside this range passed to `SetBackwardSpeedModifier` are handled is not verified in the editor.

## Example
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
