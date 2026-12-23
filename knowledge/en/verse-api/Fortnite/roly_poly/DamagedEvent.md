# roly_poly.DamagedEvent

> Summary: Signaled when damage is applied to the Roly Poly.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Signaled when damage is applied to the Roly Poly.
DamagedEvent<override>():listenable(damage_result) = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): subscribed and waited, but the event never arrived (health went 80 → 60 with Damage(20)). Reason not verified

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

damagedevent_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.DamagedEvent().Subscribe(OnDamaged)

    OnDamaged(Result:damage_result):void =
        Print("ローリーポリーがダメージを受けた")
```
