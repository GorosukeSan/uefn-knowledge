# fort_down_but_not_out_component.SetTimeToRevive

> Summary: fort_down_but_not_out_component.SetTimeToRevive
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetTimeToRevive<native><public>(NewTimeToRevive:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_down_but_not_out_component.SetTimeToRevive(7.0) → read back TimeToRevive → restore` → `before=10.000000 afterSet=7.000000 restored=10.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 3600.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the time required to revive.
settimetorevive_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_down_but_not_out_component]
        then:
            Comp.SetTimeToRevive(2.0)
```
