# cinematic_sequence_device

> Summary: Plays and stops a sequence made in Sequencer from Verse. Use it for cutscenes, opening doors and boss entrances.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It suits scenes where cameras, moving objects and sound must run together on time. To move one prop back and forth, moving a [creative_prop](../creative_prop/README.md) is simpler.

## How to use it
This example plays a gate opening and removes the barrier when it ends or is skipped.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Plays a gate opening. A button skips it, and the barrier goes away at the end
gate_opening_device := class(creative_device):
    @editable
    GateTrigger:trigger_device = trigger_device{}

    @editable
    SkipButton:button_device = button_device{}

    # A sequence set to Everyone that does not loop
    @editable
    GateSequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    GateBarrier:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        GateTrigger.TriggeredEvent.Await()
        GateSequence.Play()
        race:
            GateSequence.StoppedEvent.Await()
            block:
                SkipButton.InteractedWithEvent.Await()
                GateSequence.GoToEndAndStop()
        GateBarrier.Disable()
```

If you wait for the length with `Sleep`, you must change the number each time the sequence gets longer. Waiting for `StoppedEvent` always matches.

Skipping uses `GoToEndAndStop`, not `Stop`. `Stop` only stops and does not move to the end, so the gate would not reach its open state.

## Behavior and notes
### Who sees it
`Play()` without an argument works only when the device is set to `Everyone`. With any other setting, pass a player: `Play(Agent)`. Pass the same player when stopping.

One device is not suited to separate playback for several people. Calling `Play(Agent)` repeatedly on a device set to one viewer may play for only some of them. Place as many devices as there can be viewers at once and assign one each ([how to assign them](../../../uefn/04_Gameplay_Platform/SequenceAndAudioDevices.md)).

### When StoppedEvent does not come, or comes too often
A looping sequence never stops, so there is no event. It also did not arrive for a device of length 0, such as one with no sequence assigned (v44.00). Checking that `GetSequenceLength()` is greater than 0 before `Await` keeps you from waiting forever.

It does arrive when you call `Stop` yourself. It does not say whose playback stopped, so one device per person avoids confusion.

### Position and speed
The position can be read and set in seconds or frames. After playing a device with no sequence assigned (length 0), `GetPlaybackTime()` returned `NaN` (v44.10). `NaN` is neither less nor greater than any number, so check the length before calculating with it. `SetPlayRate(2.0)` doubles the speed.

## Declaration
```verse
# Used to trigger level sequences that allow coordination of cinematic animation, transformation, and audio tracks.
cinematic_sequence_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the sequence is stopped.
    StoppedEvent<public>:listenable(tuple()) = external {}

    # Plays the sequence. This will only work when the device is set to *Everyone*
    Play<public>():void = external {}

    # Plays the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Play<public>(Agent:agent):void = external {}

    # Plays the sequence in reverse. This will only work when the device is set to *Everyone*
    PlayReverse<public>():void = external {}

    # Plays the sequence in reverse. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    PlayReverse<public>(Agent:agent):void = external {}

    # Stops the sequence.
    Stop<public>():void = external {}

    # Stops the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Stop<public>(Agent:agent):void = external {}

    # Go to the end and stop the sequence.
    GoToEndAndStop<public>():void = external {}

    # Go to the end and stop the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    GoToEndAndStop<public>(Agent:agent):void = external {}

    # Pauses the sequence.
    Pause<public>():void = external {}

    # Pauses the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Pause<public>(Agent:agent):void = external {}

    # Toggles between `Play` and `Stop`.
    TogglePause<public>():void = external {}

    # Toggles between `Play` and `Stop`. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    TogglePause<public>(Agent:agent):void = external {}

    # Set the playback position (in frames) of the sequence.
    SetPlaybackFrame<public>(PlaybackFrame:int):void = external {}

    # Returns the playback position (in frames) of the sequence.
    GetPlaybackFrame<public>()<transacts>:int = external {}

    # Set the playback position (in time/seconds) of the sequence.
    SetPlaybackTime<public>(PlaybackTime:float):void = external {}

    # Returns the playback position (in time/seconds) of the sequence.
    GetPlaybackTime<public>()<transacts>:float = external {}

    # Set the playback rate of the sequence.
    SetPlayRate<public>(PlayRate:float):void = external {}

    # Returns the playback rate of the sequence.
    GetPlayRate<public>()<transacts>:float = external {}

    # Returns the total length (in seconds) of the sequence.
    GetSequenceLength<public>()<transacts>:float = external {}
```

## Fields
| Field | Description |
| --- | --- |
| `StoppedEvent` | Signaled when the sequence stops, whether it finished or was stopped. |

## Functions
| Function | Description |
| --- | --- |
| `Play` | Plays the sequence. Pass a player unless the device is set to `Everyone`. |
| `PlayReverse` | Plays it in reverse. |
| `Stop` | Stops where it is. |
| `GoToEndAndStop` | Jumps to the final state and stops. |
| `Pause` | Pauses. |
| `TogglePause` | Stops playback if playing, or resumes it if not. |
| `SetPlaybackFrame` | Sets the position in frames. |
| `GetPlaybackFrame` | Returns the position in frames. |
| `SetPlaybackTime` | Sets the position in seconds. |
| `GetPlaybackTime` | Returns the position in seconds. |
| `SetPlayRate` | Sets the speed. 1.0 is the original speed. |
| `GetPlayRate` | Returns the speed. |
| `GetSequenceLength` | Returns the total length in seconds. |

## Related
- [Who sequences and audio play for](../../../uefn/04_Gameplay_Platform/SequenceAndAudioDevices.md)
- [creative_prop](../creative_prop/README.md)
