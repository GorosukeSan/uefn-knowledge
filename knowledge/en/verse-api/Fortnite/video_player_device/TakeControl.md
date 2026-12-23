# video_player_device.TakeControl

> Summary: Stops the currently playing stream and starts the custom stream with the audio only playing from this device. *Stream Priority* will not work until control is released.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Stops the currently playing stream and starts the custom stream with the audio only playing from this device. *Stream Priority* will not work until control is released.
TakeControl<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `TakeControl → Restart → Seek → EnterFullScreen(P) → ExitFullScreen → MakePIPFullScreen → MakePIPDefaultSize → HidePIP → DisableCollision → EnableCollision → ReleaseControl → EndForAll → Disable → Enable` → `no error`

## Notes
- *Stream Priority* does not work until control is released.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

takecontrol_example := class(creative_device):
    @editable
    Device:video_player_device = video_player_device{}

    OnBegin<override>()<suspends>:void =
        Device.TakeControl()
```
