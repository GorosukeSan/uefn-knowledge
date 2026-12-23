# has_spire_functionality.Spawn

> Summary: Spawns the Spire, causing it to become visible and enabling collision *  Does nothing if the Spire is already spawned or destroyed
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns the Spire, causing it to become visible and enabling collision
# *  Does nothing if the Spire is already spawned or destroyed
Spawn<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Receive the scout spire (scout_spire_device) as has_spire_functionality, Reset → Spawn → widen ActivationDistance → change Health → Destroy → Spawn (after destroyed) → Reset. States and events` → `distance=5500.000000 | start spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | disable+spawn spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | hp50 spawned=1 activated=0 destroyed=0 hp=50.000000/500.000000 | destroy spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | spawnAfter spawned=0 activated=0 destroyed=1 hp=50.000000/500.000000 | reset spawned=1 activated=0 destroyed=0 hp=500.000000/500.000000 | ev=destroy`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# スパイアをスポーンさせ、表示してコリジョンを有効にする。すでにスポーン済み、または破壊済みの場合は何もしない。
spawn_example := class(creative_device):
    @editable
    Spire:scout_spire_device = scout_spire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Spire)

    Use(Target:has_spire_functionality):void =
        Target.Spawn()
```
