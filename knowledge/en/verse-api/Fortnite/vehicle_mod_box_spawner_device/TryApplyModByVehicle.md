# vehicle_mod_box_spawner_device.TryApplyModByVehicle

> Summary: Apply the mod at `Index` in the device's list to `Vehicle`. * The first index in the list is `0` for Custom List Mod 1. * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`. * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` or `Vehicle` is invalid. * `Vehicle` must be an actual `fort_vehicle`. A vehicle spawner device will not be valid. * `ModApplyOverriddenEvent`, `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` are a few ways to get a `fort_vehicle` value.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Apply the mod at `Index` in the device's list to `Vehicle`.
# * The first index in the list is `0` for Custom List Mod 1.
# * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`.
# * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` or `Vehicle` is invalid.
# * `Vehicle` must be an actual `fort_vehicle`. A vehicle spawner device will not be valid.
# * `ModApplyOverriddenEvent`, `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` are a few ways to get a `fort_vehicle` value.
TryApplyModByVehicle<public>(Index:int, Vehicle:fort_vehicle)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `TryApplyModByVehicle[0 / 1 / -1, V] on a car Vehicle → count of ModAppliedEvent` → `no vehicle`
