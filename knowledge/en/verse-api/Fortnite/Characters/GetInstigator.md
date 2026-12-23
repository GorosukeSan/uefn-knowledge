# Characters.GetInstigator

> Summary: Returns a `game_action_instigator` interface for `InAgent`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns a `game_action_instigator` interface for `InAgent`.
(InAgent:agent).GetInstigator<native><public>()<transacts>:game_action_instigator
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetInstigator(...)` on a value of `agent`

## Behavior in the editor
- v44.00: `GetInstigator → whether GetInstigatorAgent is the same player` → `back=same`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent を、ゲーム内の行動の主（instigator）として表す。
getinstigator_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Instigator := Agent.GetInstigator()
        if (Source := Instigator.GetInstigatorAgent[]):
            Print("instigator から agent に戻せた")
```
