# fort_strafeable.SetSidewaysSpeedModifier

> Summary: fort_strafeable.SetSidewaysSpeedModifier
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSidewaysSpeedModifier<public>(NewSidewaysSpeedModifier:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Receive as fort_strafeable and Set (0.5, 0.25) and (-1, 3) → read back → restore. The player's locomotion / crouch and the locomotion of fort_player_character{}` → `player loco default=(0.800000,0.650000) set(0.5,0.25)=(0.500000,0.250000) set(-1,3)=(0.000000,1.000000) restored=(0.800000,0.650000) | player crouch default=(0.800000,0.650000) set(0.5,0.25)=(0.500000,0.250000) set(-1,3)=(0.000000,1.000000) restored=(0.800000,0.650000) | template loco default=(0.800000,0.650000) set(0.5,0.25)=(0.500000,0.250000) set(-1,3)=(0.000000,1.000000) restored=(0.800000,0.650000)`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

setsidewaysspeedmodifier_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_locomotion_component]
        then:
            Comp.SetSidewaysSpeedModifier(600.0)
```
