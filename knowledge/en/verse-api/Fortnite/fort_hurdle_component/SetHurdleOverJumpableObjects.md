# fort_hurdle_component.SetHurdleOverJumpableObjects

> Summary: fort_hurdle_component.SetHurdleOverJumpableObjects
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetHurdleOverJumpableObjects<native><public>(NewHurdleOverJumpableObjects:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_hurdle_component.SetHurdleOverJumpableObjects(true) → read back HurdleOverJumpableObjects → restore` → `before=f afterSet=t restored=f`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets HurdleOverJumpableObjects (readable through the public field HurdleOverJumpableObjects).
sethurdleoverjumpableobjects_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_hurdle_component]
        then:
            Comp.SetHurdleOverJumpableObjects(true)
```
