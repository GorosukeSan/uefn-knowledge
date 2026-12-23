# bank_vault_device.ForceOpen

> Summary: Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
ForceOpen<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to OpenEvent, ForceOpen → after 1 second` → `openEvents=1 sequence=false index=none`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 残りの弱点を壊して扉を開ける（OpenEvent）。
forceopen_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ForceOpen()
```
