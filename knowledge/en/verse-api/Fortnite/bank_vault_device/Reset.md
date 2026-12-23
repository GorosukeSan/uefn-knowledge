# bank_vault_device.Reset

> Summary: Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
(/Fortnite.com/Devices/bank_vault_interface:)Reset<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → break one weakpoint → Reset → IsEnabled / IsSequenceActive / index` → `enabled=true sequence=false index=none`
- Partially verified (v44.00, in the editor): `Reset right after Start without breaking a weakpoint, then redo Enable → StartSequence and check it works again (round trip)` → `started: sequence=true index=0 | afterReset: enabled=true sequence=false index=none | restarted: enabled=true sequence=true index=0`
- Partially verified (v44.00, in the editor): `Reset without having started the sequence (left enabled / after disabling), and look at IsEnabled` → `idle: enabledAfterReset=true | disabled=false then Reset -> enabled=false`

## Notes
- After Reset, the procedure could be repeated with Enable and StartSequence.
- Calling Reset after disabling did not enable it; it stayed disabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 金庫を最初の状態に戻す。手順は止まり、弱点の番号は無しになるが、デバイスは有効のまま。
reset_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
