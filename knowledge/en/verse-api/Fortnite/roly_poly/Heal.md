# roly_poly.Heal

> Summary: Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing. Use 'Heal(:healing_args):void' when healing is being applied from a known instigator and source.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Heal the Roly Poly anonymously by 'Amount'. Setting 'Amount' to less than 0 will cause no healing.
# Use 'Heal(:healing_args):void' when healing is being applied from a known instigator and source.
Heal<override>(Amount:float):void = external {}

# Heal the Roly Poly by 'Args.Amount'. Setting 'Amount' to less than 0 will cause no healing.
Heal<override>(Args:healing_args):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → GetHealth, GetMaxHealth → SetMaxHealth(200) → SetHealth(50) → SetHealth(0) → SetHealth(999) → Heal / Damage and events → read back` → `start 800.000000/800.000000 | max200 200.000000/200.000000 | hp50 50.000000 hp0 1.000000 hp999 200.000000 | heal30 80.000000 heal-30 80.000000 | dmg20 60.000000 dmg-20 60.000000 | max0 0.300000/1.000000 max99999 2999.700195/9999.000000 | ev=`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

heal_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.Heal(20.0)
```
