# player_checkpoint_device.IsRegistered

> Summary: Succeeds when `Agent` is registered to this checkpoint.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds when `Agent` is registered to this checkpoint.
IsRegistered<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; agrees with GetRegisteredAgents before and after Register): `IsRegistered and GetRegisteredAgents → Register(P) → the same → Disable → Enable` → `before in=0 n=0 | register in=1 n=1`
<!-- CHK:BEGIN -->
- Verified (v44.00, in the editor; IsRegistered and GetRegisteredAgents): `Register while Disabled → IsRegistered → Enable → Register × 2 → GetRegisteredAgents. Running totals of events` → `off: reg=0 n=0 on: reg=1 n=1 again: n=2 first=1 perAgent=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isregistered_example := class(creative_device):
    @editable
    Device:player_checkpoint_device = player_checkpoint_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.IsRegistered[Agent]):
            Print("チェックポイントに登録済み")
        else:
            Print("登録されていない")
```
