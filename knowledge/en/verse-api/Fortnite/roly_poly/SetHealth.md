# roly_poly.SetHealth

> Summary: Sets the health state of the Roly Poly to 'Health'. * Health state will be clamped between 1.0 and 'GetMaxHealth'. * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the health state of the Roly Poly to 'Health'.
# * Health state will be clamped between 1.0 and 'GetMaxHealth'.
# * Health state cannot be directly set to 0.0. To eliminate the Roly Poly, use the 'Dismiss' function on the spawner instead.
SetHealth<override>(Health:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → GetHealth, GetMaxHealth → SetMaxHealth(200) → SetHealth(50) → SetHealth(0) → SetHealth(999) → Heal / Damage and events → read back` → `start 800.000000/800.000000 | max200 200.000000/200.000000 | hp50 50.000000 hp0 1.000000 hp999 200.000000 | heal30 80.000000 heal-30 80.000000 | dmg20 60.000000 dmg-20 60.000000 | max0 0.300000/1.000000 max99999 2999.700195/9999.000000 | ev=`

## Notes
- Health cannot be set directly to 0.0. To defeat, use `Dismiss` on the spawner side.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

sethealth_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.SetHealth(50.0)
```
