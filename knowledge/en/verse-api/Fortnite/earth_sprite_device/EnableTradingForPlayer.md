# earth_sprite_device.EnableTradingForPlayer

> Summary: Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite.
EnableTradingForPlayer<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` がトレードできるようにし、このスプライトでのトレード回数をリセットする。
enabletradingforplayer_example := class(creative_device):
    @editable
    Target:earth_sprite_device = earth_sprite_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.EnableTradingForPlayer(Agent)
```
