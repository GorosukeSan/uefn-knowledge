# earth_sprite_device.DisableTradingForPlayer

> Summary: Prevents the `agent` from trading.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Prevents the `agent` from trading.
DisableTradingForPlayer<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` がトレードできないようにする。
disabletradingforplayer_example := class(creative_device):
    @editable
    Target:earth_sprite_device = earth_sprite_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DisableTradingForPlayer(Agent)
```
