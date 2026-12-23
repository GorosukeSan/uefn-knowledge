# input_trigger_device.Enable

> Summary: Enables this device. An Input Trigger will listen for inputs from players that meet the device requirements.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables this device.
# An Input Trigger will listen for inputs from players that meet the device requirements.
Enable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsHeld(P) → Register(P) → IsHeld → Unregister → UnregisterAll → Disable → Enable (no input)` → `held0=0 afterRegister=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを有効にする。デバイスの条件を満たすプレイヤーからの入力を受け付ける。
enable_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
