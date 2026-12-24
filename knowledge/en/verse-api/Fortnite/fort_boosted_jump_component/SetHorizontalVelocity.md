# fort_boosted_jump_component.SetHorizontalVelocity

> Summary: fort_boosted_jump_component.SetHorizontalVelocity
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetHorizontalVelocity<native><public>(NewHorizontalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_boosted_jump_component.SetHorizontalVelocity(900.0) → read back HorizontalVelocity → restore` → `before=1024.000000 afterSet=900.000000 restored=1024.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets HorizontalVelocity (readable through the public field HorizontalVelocity).
sethorizontalvelocity_example := class(creative_device):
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
            Comp.SetHorizontalVelocity(600.0)
```
