# fort_boosted_jump_component.SetVerticalVelocity

> Summary: fort_boosted_jump_component.SetVerticalVelocity
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetVerticalVelocity<native><public>(NewVerticalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_boosted_jump_component.SetVerticalVelocity(2000.0) → read VerticalVelocity back → restore` → `before=80.000000 afterSet=2000.000000 restored=80.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets VerticalVelocity (readable through the public field VerticalVelocity).
setverticalvelocity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_boosted_jump_component]
        then:
            Comp.SetVerticalVelocity(600.0)
```
