# vfx_creator_device.BeginForAll

> Summary: Starts the effect at every `agent`'s location. This option is only valid if *Stick to Player* is enabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts the effect at every `agent`'s location. This option is only valid if *Stick to Player* is enabled.
BeginForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `BeginForAll → EndForAll` → `no error`
<!-- CHK:BEGIN -->

## Notes
- Only effective when *Stick to Player* is enabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

beginforall_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        # Works only when Stick to Player is enabled.
        Device.BeginForAll()
```
