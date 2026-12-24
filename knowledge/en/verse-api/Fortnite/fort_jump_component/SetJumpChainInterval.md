# fort_jump_component.SetJumpChainInterval

> Summary: fort_jump_component.SetJumpChainInterval
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetJumpChainInterval<native><public>(NewJumpChainInterval:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `fort_jump_component.SetJumpChainInterval(0.7) → read back JumpChainInterval → restore` → `before=1.000000 afterSet=0.700000 restored=1.000000`

## Specification (declarations)
- The `@editable_number` of that field is minimum 0.000000 and maximum 3600.000000 (digest).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Sets the interval within which jumps count as chained jumps.
setjumpchaininterval_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_jump_component]
        then:
            Comp.SetJumpChainInterval(2.0)
```
