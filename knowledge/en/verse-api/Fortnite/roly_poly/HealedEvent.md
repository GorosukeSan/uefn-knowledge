# roly_poly.HealedEvent

> Summary: Signaled when healing is applied to the Roly Poly.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Signaled when healing is applied to the Roly Poly.
HealedEvent<override>():listenable(healing_result) = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: subscribed and waited, but the event never arrived (health went 50 → 80 with Heal(30)).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/Diagnostics }

healedevent_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.HealedEvent().Subscribe(OnHealed)

    OnHealed(Result:healing_result):void =
        Print("The Rolly Polly was healed")
```
