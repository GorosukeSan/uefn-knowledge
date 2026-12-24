# fort_slide_component.SetMaxSlideSpeed

> Summary: fort_slide_component.SetMaxSlideSpeed
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxSlideSpeed<native><public>(NewMaxSlideSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_slide_component.SetMaxSlideSpeed(1600.0) → read back MaxSlideSpeed → restore` → `before=1200.000000 afterSet=1600.000000 restored=1200.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets MaxSlideSpeed (readable through the public field MaxSlideSpeed).
setmaxslidespeed_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_slide_component]
        then:
            Comp.SetMaxSlideSpeed(600.0)
```
