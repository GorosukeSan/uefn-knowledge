# video_player_device.Disable

> Summary: Disables this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device.
Disable<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `TakeControl → Restart → Seek → EnterFullScreen(P) → ExitFullScreen → MakePIPFullScreen → MakePIPDefaultSize → HidePIP → DisableCollision → EnableCollision → ReleaseControl → EndForAll → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:video_player_device = video_player_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
