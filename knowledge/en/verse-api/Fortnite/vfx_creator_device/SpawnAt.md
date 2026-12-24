# vfx_creator_device.SpawnAt

> Summary: Spawns the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Spawns the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
SpawnAt<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SpawnAt(P) → Remove(P)` → `no error`
<!-- CHK:BEGIN -->

## Notes
- Only effective when *Stick to Player* is enabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnat_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Spawns the effect at the position of whoever pressed it.
        Device.SpawnAt(Agent)
```
