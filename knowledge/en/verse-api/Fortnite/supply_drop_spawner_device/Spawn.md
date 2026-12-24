# supply_drop_spawner_device.Spawn

> Summary: Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
Spawn<public>(Agent:agent):void = external {}

# Spawns a supply drop provided one hasn't already spawned.
Spawn<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `Spawn(P) → events while waiting 8 seconds → Lock → Unlock → Open(P) → DestroyBalloon → DestroySpawnedDrops → 1 second → events` → `after8s ev=[] | after destroy ev=[balloonPopped,landed,crateDestroyed]`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_example := class(creative_device):
    @editable
    Device:supply_drop_spawner_device = supply_drop_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Spawns with the team of whoever pressed it as the owning team.
        Device.Spawn(Agent)
```
