# vfx_creator_device.EndForAll

> Summary: Ends the effect at every `agent`'s locations. This option is only valid if *Stick to Player* is enabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Ends the effect at every `agent`'s locations. This option is only valid if *Stick to Player* is enabled.
EndForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `BeginForAll → EndForAll` → `no error`
<!-- CHK:BEGIN -->

## Notes
- Only effective when *Stick to Player* is enabled.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

endforall_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        Device.EndForAll()
```
