# fort_crouch_component.SetCrouchJogSpeed

> Summary: fort_crouch_component.SetCrouchJogSpeed
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetCrouchJogSpeed<native><public>(NewCrouchJogSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_crouch_component.SetCrouchJogSpeed(222.0) → read back CrouchJogSpeed → restore` → `before=225.000000 afterSet=222.000000 restored=225.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 10000.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets CrouchJogSpeed (readable through the public field CrouchJogSpeed).
setcrouchjogspeed_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_crouch_component]
        then:
            Comp.SetCrouchJogSpeed(600.0)
```
