# fort_glide_component.SetAutoDeployHeight

> Summary: fort_glide_component.SetAutoDeployHeight
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAutoDeployHeight<native><public>(NewAutoDeployHeight:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_glide_component.SetAutoDeployHeight(1200.0) → read back AutoDeployHeight → restore` → `before=3500.000000 afterSet=1200.000000 restored=3500.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 100000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the height at which the glider deploys automatically.
setautodeployheight_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_glide_component]
        then:
            Comp.SetAutoDeployHeight(200.0)
```
