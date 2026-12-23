# bank_vault_interface.Reset

> Summary: Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
(/Fortnite.com/Devices/bank_vault_interface:)Reset<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsSequenceActive, index and health all returned to their pre-start values): `Receive the vault as bank_vault_interface, Reset → Enable → StartSequence → PauseSequence after the weakpoint appears → StartSequence → SetActiveWeakpointHealth(half) → RestoreActiveWeakpoint → DestroyActiveWeakpoint → ForceOpen → Reset. The order of states and events` → `count=5 dps=25.000000 | reset seq=0 idx=- hp=-/750.000000 | start2s seq=1 idx=0 hp=750.000000/750.000000 | pause seq=0 idx=0 hp=750.000000/750.000000 | half seq=1 idx=0 hp=375.000000/750.000000 | restore seq=1 idx=0 hp=750.000000/750.000000 | destroy seq=1 idx=1 hp=750.000000/750.000000 | +3s seq=1 idx=1 hp=750.000000/750.000000 | force seq=0 idx=1 hp=0.000000/750.000000 | reset seq=0 idx=- hp=-/750.000000 | ev=start,act0,des0,act1,open`

## Notes
- The device must be enabled

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 金庫を既定の状態に戻し、デバイスを非アクティブ化して全ウィークポイントを最大体力まで回復する。
reset_example := class(creative_device):
    @editable
    Vault:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Vault)

    Use(Target:bank_vault_interface):void =
        Target.Reset()
```
