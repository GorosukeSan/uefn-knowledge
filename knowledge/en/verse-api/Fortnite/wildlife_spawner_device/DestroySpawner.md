# wildlife_spawner_device.DestroySpawner

> Summary: Destroys this device, marking `Agent` as the destroyer of the device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys this device, marking `Agent` as the destroyer of the device.
DestroySpawner<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → DestroySpawner(P) → number of GetAgents, then Spawn again` → `agentsAfterDestroy=2 afterSpawn=2`
<!-- CHK:BEGIN -->

## Notes
- Calling Spawn after DestroySpawner did not increase the GetAgents count.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

destroyspawner_example := class(creative_device):
    @editable
    Device:wildlife_spawner_device = wildlife_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人が壊したことにしてデバイスを壊す。
        Device.DestroySpawner(Agent)
```
