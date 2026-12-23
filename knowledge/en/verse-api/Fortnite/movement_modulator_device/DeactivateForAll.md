# movement_modulator_device.DeactivateForAll

> Summary: Removes the movement effect from all Agents.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the movement effect from all Agents.
DeactivateForAll<public>()<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `Activate(P) → ApplyMovementSpeed(P, 3 values) → ClearMovementSpeed → Deactivate(P) → DeactivateForAll → Disable → Enable` → `no error`
- v44.00: `Activate → Disable → Activate → Enable → Activate → DeactivateForAll. Running total of ActivationEvent` → `| activate: act=1 | off: act=1 | activateOff: act=1 | on: act=1 | activateOn: act=2 | deactivateAll: act=2 | activateAgain: act=3 | deactivate: act=3 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

deactivateforall_example := class(creative_device):
    @editable
    Device:movement_modulator_device = movement_modulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.DeactivateForAll()
```
