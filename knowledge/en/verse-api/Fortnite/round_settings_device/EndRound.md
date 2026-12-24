# round_settings_device.EndRound

> Summary: Ends the round immediately with `Agent`'s team set as the winner of the round.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Ends the round immediately with `Agent`'s team set as the winner of the round.
EndRound<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

endround_example := class(creative_device):
    @editable
    Device:round_settings_device = round_settings_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Ends the round with the team of whoever pressed it as the winner.
        Device.EndRound(Agent)
```
