# healing_cactus_device.Burst

> Summary: Burst the plant if the device is enabled, passing in the triggering `agent`. If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Burst the plant if the device is enabled, passing in the triggering `agent`.
# If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
Burst<public>(Agent:agent):void = external {}

# Burst the plant if the device is enabled, passing in the triggering `agent`.
# If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
Burst<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスが有効なら植物を破裂させる。
burst_example := class(creative_device):
    @editable
    Target:healing_cactus_device = healing_cactus_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Burst(Agent)
```
