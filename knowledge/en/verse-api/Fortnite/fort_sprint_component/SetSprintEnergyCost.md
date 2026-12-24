# fort_sprint_component.SetSprintEnergyCost

> Summary: fort_sprint_component.SetSprintEnergyCost
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSprintEnergyCost<native><public>(NewSprintEnergyCost:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_sprint_component.SetSprintEnergyCost(3.0) → read back SprintEnergyCost → restore` → `before=15.000000 afterSet=3.000000 restored=15.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets SprintEnergyCost (readable through the public field SprintEnergyCost).
setsprintenergycost_example := class(creative_device):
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
            Comp.SetSprintEnergyCost(10.0)
```
