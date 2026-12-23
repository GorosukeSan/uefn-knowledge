# switch_device.SetStateResetTime

> Summary: Updates the *State Reset Time* for the device, in seconds, clamped to the Min and Max defined in the device. This will not apply to any state reset timers currently in effect. Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Updates the *State Reset Time* for the device, in seconds, clamped to the Min and Max defined in the device.
# This will not apply to any state reset timers currently in effect.
# Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
SetStateResetTime<public>(Time:float):void = external {}

# Updates the *State Reset Time* for the device, in seconds,for a specific player (if *Store State Per Player* is *Yes*), clamped to the Min and Max defined in the device.
# This will not apply to any state reset timers currently in effect.
# Set to 0.0 to disable the State Reset Time. Set to less than 0.0 to reset to default.
SetStateResetTime<public>(Agent:agent, Time:float):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetStateResetTime(3.0) / SetStateResetTime(P, 4.0) → GetStateResetTime` → `before=-1.000000 after=3.000000 agent=4.000000 global=4.000000`
<!-- CHK:BEGIN -->

## Notes
- Even when set with an agent, GetStateResetTime without an agent returned the same value. On a device where IsStatePerAgent is false, setting it for P, Q, or globally gave the same value for all three.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setstateresettime_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetStateResetTime(5.0)
        Device.SetState(true)
```
