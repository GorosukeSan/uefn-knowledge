# spire_spike_device.Destroy

> Summary: Destroy the Spire Spike. Will cause the Spire Spike to drop its loot.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroy the Spire Spike. Will cause the Spire Spike to drop its loot.
Destroy<public>(Instigator:?agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroy_example := class(creative_device):
    @editable
    Device:spire_spike_device = spire_spike_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人が壊したことにする（ルートを落とす）。
        Device.Destroy(option{Agent})
```
