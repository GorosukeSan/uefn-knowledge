# vehicle_mod_box_spawner_device.SetOverrideModApplyEvent

> Summary: If `Override` is `true`, destroying the mod box with a vehicle will trigger `ModApplyOverriddenEvent` and a mod will not be applied. * In this case, destroying the mod box will not trigger `ModAppliedEvent`, `ModApplyFailEvent`, or `NoModEvent`. * The values returned by `ModApplyOverriddenEvent` can be used for `TryApplyModByAgent` and `TryApplyModByVehicle`, so the event can be handled manually. * See `ModApplyOverriddenEvent` for more information.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# If `Override` is `true`, destroying the mod box with a vehicle will trigger `ModApplyOverriddenEvent` and a mod will not be applied.
# * In this case, destroying the mod box will not trigger `ModAppliedEvent`, `ModApplyFailEvent`, or `NoModEvent`.
# * The values returned by `ModApplyOverriddenEvent` can be used for `TryApplyModByAgent` and `TryApplyModByVehicle`, so the event can be handled manually.
# * See `ModApplyOverriddenEvent` for more information.
SetOverrideModApplyEvent<public>(Override:logic):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetOverrideModApplyEvent(true) → TryApplyModByVehicle[1, V] → number of ModApplyOverriddenEvent, set back to false` → `no vehicle`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Vehicles }
using { /UnrealEngine.com/Temporary/Diagnostics }

setoverridemodapplyevent_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # true にすると MOD は付かず ModApplyOverriddenEvent だけが出る。
        Device.SetOverrideModApplyEvent(true)
        Device.ModApplyOverriddenEvent.Subscribe(OnOverridden)

    OnOverridden(Result:tuple(?agent, fort_vehicle, int)):void =
        Print("MOD の適用が上書きされた 番号 {Result(2)}")
```
