# fort_sprint_component.SetSprintJumpEnergyCost

> Summary: fort_sprint_component.SetSprintJumpEnergyCost
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSprintJumpEnergyCost<native><public>(NewSprintJumpEnergyCost:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_sprint_component.SetSprintJumpEnergyCost(4.0) → read SprintJumpEnergyCost back → restore` → `before=20.000000 afterSet=4.000000 restored=20.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest). How values outside this range passed to `SetSprintJumpEnergyCost` are handled is not verified in the editor.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# SprintJumpEnergyCost を設定する（公開フィールド SprintJumpEnergyCost で読める）。
setsprintjumpenergycost_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_sprint_component]
        then:
            Comp.SetSprintJumpEnergyCost(10.0)
```
