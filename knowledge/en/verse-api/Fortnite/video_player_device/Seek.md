# video_player_device.Seek

> Summary: Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
Seek<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `TakeControl → Restart → Seek → EnterFullScreen(P) → ExitFullScreen → MakePIPFullScreen → MakePIPDefaultSize → HidePIP → DisableCollision → EnableCollision → ReleaseControl → EndForAll → Disable → Enable` → `no error`

## Notes
- While seeking, the stream pauses while the video is buffered.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

seek_example := class(creative_device):
    @editable
    Device:video_player_device = video_player_device{}

    OnBegin<override>()<suspends>:void =
        # Seeks to the Triggered Seek Time position.
        Device.Seek()
```
