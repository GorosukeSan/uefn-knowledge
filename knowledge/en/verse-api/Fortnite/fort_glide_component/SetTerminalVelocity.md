# fort_glide_component.SetTerminalVelocity

> Summary: fort_glide_component.SetTerminalVelocity
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetTerminalVelocity<native><public>(NewTerminalVelocity:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_glide_component.SetTerminalVelocity(-700.0) → read TerminalVelocity back → restore` → `before=500.000000 afterSet=0.000000 restored=500.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the terminal velocity while gliding.
setterminalvelocity_example := class(creative_device):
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
            Comp.SetTerminalVelocity(600.0)
```
