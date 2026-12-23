# video_player_device.EnableCollision

> Summary: Enables collision checks on this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Enables collision checks on this device.
EnableCollision<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `TakeControl → Restart → Seek → EnterFullScreen(P) → ExitFullScreen → MakePIPFullScreen → MakePIPDefaultSize → HidePIP → DisableCollision → EnableCollision → ReleaseControl → EndForAll → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enablecollision_example := class(creative_device):
    @editable
    Device:video_player_device = video_player_device{}

    OnBegin<override>()<suspends>:void =
        Device.EnableCollision()
```
