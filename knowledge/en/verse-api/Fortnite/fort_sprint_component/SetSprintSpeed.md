# fort_sprint_component.SetSprintSpeed

> Summary: fort_sprint_component.SetSprintSpeed
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSprintSpeed<native><public>(NewSprintSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_sprint_component.SetSprintSpeed(777.0) → read back SprintSpeed → restore` → `before=770.000000 afterSet=777.000000 restored=770.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets SprintSpeed (readable through the public field SprintSpeed).
setsprintspeed_example := class(creative_device):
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
            Comp.SetSprintSpeed(600.0)
```
