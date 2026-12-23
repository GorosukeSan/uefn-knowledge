# vfx_creator_device.TogglePauseForAll

> Summary: Pauses the effect at every `agent`'s locations if it is playing, or resumes the effect if it is paused. When paused the effect freezes in place.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Pauses the effect at every `agent`'s locations if it is playing, or resumes the effect if it is paused.
# When paused the effect freezes in place.
TogglePauseForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `BeginForAll → TogglePauseForAll ×2 → EndForAll` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

togglepauseforall_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        Device.TogglePauseForAll()
```
