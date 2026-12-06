# cinematic_sequence_device

> Summary: Used to trigger level sequences that allow coordination of cinematic animation, transformation, and audio tracks.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to trigger level sequences that allow coordination of cinematic animation, transformation, and audio tracks.
cinematic_sequence_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StoppedEvent` | `StoppedEvent<public>:listenable(tuple()) = external {}` | Signaled when the sequence is stopped. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Play](Play.md) | Plays the sequence. This will only work when the device is set to *Everyone* |
| [PlayReverse](PlayReverse.md) | Plays the sequence in reverse. This will only work when the device is set to *Everyone* |
| [Stop](Stop.md) | Stops the sequence. |
| [GoToEndAndStop](GoToEndAndStop.md) | Go to the end and stop the sequence. |
| [Pause](Pause.md) | Pauses the sequence. |
| [TogglePause](TogglePause.md) | Toggles between `Play` and `Stop`. |
| [SetPlaybackFrame](SetPlaybackFrame.md) | Set the playback position (in frames) of the sequence. |
| [GetPlaybackFrame](GetPlaybackFrame.md) | Returns the playback position (in frames) of the sequence. |
| [SetPlaybackTime](SetPlaybackTime.md) | Set the playback position (in time/seconds) of the sequence. |
| [GetPlaybackTime](GetPlaybackTime.md) | Returns the playback position (in time/seconds) of the sequence. |
| [SetPlayRate](SetPlayRate.md) | Set the playback rate of the sequence. |
| [GetPlayRate](GetPlayRate.md) | Returns the playback rate of the sequence. |
| [GetSequenceLength](GetSequenceLength.md) | Returns the total length (in seconds) of the sequence. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Length, position and speed as placed` → `length=0.000000 time=0.000000 frame=0 rate=1.000000`
