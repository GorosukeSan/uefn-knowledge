# channel_device.Transmit

> Summary: Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
Transmit<public>(Agent:?agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# チャンネルに信号を送る。送り主の agent を渡せる（無しでも送れる）。
transmit_example := class(creative_device):
    @editable
    Channel:channel_device = channel_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Channel.Transmit(option{Agent})
```
