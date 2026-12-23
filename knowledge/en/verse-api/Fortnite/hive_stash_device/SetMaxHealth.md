# hive_stash_device.SetMaxHealth

> Summary: Set the device's current maximum health.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the device's current maximum health.
SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスの現在の最大体力を設定する。
setmaxhealth_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMaxHealth(200.0)
```
