# video_player_device.Seek

> Summary: Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
Seek<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- While seeking, the stream pauses while the video is buffered.
