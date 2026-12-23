# has_spire_functionality.Reset

> Summary: Resets the Spire to its initial state.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the Spire to its initial state.
(/Fortnite.com/Devices/has_spire_functionality:)Reset<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsSpawned, IsDestroyed and health returning to max): `Receive the scout spire (scout_spire_device) as has_spire_functionality, Reset → Spawn → widen ActivationDistance → change Health → Destroy → Spawn (after destroyed) → Reset. States and events` → `distance=5500.000000 | start spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | disable+spawn spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | hp50 spawned=1 activated=0 destroyed=0 hp=50.000000/500.000000 | destroy spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | spawnAfter spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | reset spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | ev=destroy`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# スパイアを初期状態に戻す。
reset_example := class(creative_device):
    @editable
    Spire:scout_spire_device = scout_spire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Spire)

    Use(Target:has_spire_functionality):void =
        Target.Reset()
```
