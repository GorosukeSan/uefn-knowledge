# switch_device.IsStatePerAgent

> Summary: Query whether this device has a single global on/off state, or has a personalized on/off state for each individual agent.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Query whether this device has a single global on/off state, or has a personalized on/off state for each individual agent.
IsStatePerAgent<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsStatePerAgent[] as placed` → `false`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isstateperagent_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsStatePerAgent[]):
            Print("agent ごとの状態")
        else:
            Print("全員共通の状態")
```
