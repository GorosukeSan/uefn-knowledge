# has_spire_functionality.IsActivated

> Summary: If this Spire is currently activated. * Succeeds if activated. Fails if deactivated * An activated will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# If this Spire is currently activated.
# * Succeeds if activated. Fails if deactivated
# * An activated will react to enemies and take damage
# * Becomes activated from being enabled and players entering the `Activation Distance`
IsActivated<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Receive the scout spire (scout_spire_device) as has_spire_functionality, Reset → Spawn → widen ActivationDistance → change Health → Destroy → Spawn (after destroyed) → Reset. States and events` → `distance=5500.000000 | start spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | disable+spawn spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | hp50 spawned=1 activated=0 destroyed=0 hp=50.000000/500.000000 | destroy spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | spawnAfter spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | reset spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | ev=destroy`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# スパイアが起動していれば成功し、停止していれば失敗する（`<decides>`）。
isactivated_example := class(creative_device):
    @editable
    Spire:scout_spire_device = scout_spire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Spire)

    Use(Target:has_spire_functionality):void =
        if (Target.IsActivated[]):
            Print("IsActivated が成功した")
        else:
            Print("IsActivated が失敗した")
```
