# bank_vault_interface.IsSequenceActive

> Summary: Whether the vault sequence is currently active and not paused.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Whether the vault sequence is currently active and not paused.
IsSequenceActive<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Receive the vault as bank_vault_interface, Reset → Enable → StartSequence → PauseSequence after the weakpoint appears → StartSequence → SetActiveWeakpointHealth(half) → RestoreActiveWeakpoint → DestroyActiveWeakpoint → ForceOpen → Reset. The order of states and events` → `count=5 dps=25.000000 | reset seq=0 idx=- hp=-/750.000000 | start2s seq=1 idx=0 hp=750.000000/750.000000 | pause seq=0 idx=0 hp=750.000000/750.000000 | half seq=1 idx=0 hp=375.000000/750.000000 | restore seq=1 idx=0 hp=750.000000/750.000000 | destroy seq=1 idx=1 hp=750.000000/750.000000 | +3s seq=1 idx=1 hp=750.000000/750.000000 | force seq=0 idx=1 hp=0.000000/750.000000 | reset seq=0 idx=- hp=-/750.000000 | ev=start,act0,des0,act1,open`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 金庫のシーケンスが進行中で、一時停止していなければ成功する（`<decides>`）。
issequenceactive_example := class(creative_device):
    @editable
    Vault:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Vault)

    Use(Target:bank_vault_interface):void =
        if (Target.IsSequenceActive[]):
            Print("IsSequenceActive が成功した")
        else:
            Print("IsSequenceActive が失敗した")
```
