# sound_component

> Summary: The component that plays a sound at an entity's position. Code can start and stop it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it for sounds that come from a place, such as an alarm, a humming machine or an opening chest. For finer control, such as different volumes per player, look at the [audio devices](../../../uefn/03_UI_Presentation/AudioDevices.md).

## How to use it
This plays a looping sound only while an alarm is on.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Put this on the same entity as a sound_component with a looping sound
siren_component<public> := class<final_super>(component):

    AlarmStarted<public>:event() = event(){}
    AlarmStopped<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        if (Sound := Entity.GetComponent[sound_component]):
            defer:
                Sound.Stop()
            loop:
                AlarmStarted.Await()
                Sound.Play()
                AlarmStopped.Await()
                Sound.Stop()
```

Turn off `AutoPlay` for sounds that code starts. Left on, they also play when the game begins. For a constant sound such as a waterfall, leave `AutoPlay` on and you need no code.

## Behavior and notes
- The sound is decided by the sound asset you add in the editor, and `Play()` cannot choose another. To play different sounds, give each its own child entity and pick which one to get.
- There is no event for the end of a sound and no function to check whether it is playing (v44.10). To wait for the end, keep the length of the sound yourself and `Sleep`.
- On an entity shown only to some players with `SetPresentableToPlayers`, the sound was still heard by the others (v43.12). Assume everyone hears it even when the visuals are hidden.
- Code can only read `Enabled` and `AutoPlay`. Switch with `Enable()` and `Disable()`.

## Declaration
```verse
sound_component<native><public> := class<abstract><final_super><epic_internal>(component, enableable):
    @editable
    var<private> AutoPlay<native><public>:logic = external {}

    # Play the sound asset
    Play<native><public>()<predicts>:void

    # Stop the sound asset
    Stop<native><public>()<predicts>:void

    # Enable the sound component.
    Enable<override><native>():void

    # Disable the sound component.
    Disable<override><native>():void

    # Succeeds if the sound component is enabled, fails if it is disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    var<private> Enabled<native><public>:logic = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AutoPlay` `@editable` | `logic` | Whether it starts by itself. |
| `Enabled` `@editable` | `logic` | Whether it starts enabled. |

## Functions
| Function | Description |
| --- | --- |
| `Play` | Plays the sound. |
| `Stop` | Stops the sound. |
| `Enable` / `Disable` | Enables or disables the component. |
| `IsEnabled` | Succeeds while it is enabled. |

## Related
- [particle_system_component](../particle_system_component/README.md)
- [learn: preparing and adding a sound](https://learn.gorosuke.net/en/component-docs/basic/sound-component/)
