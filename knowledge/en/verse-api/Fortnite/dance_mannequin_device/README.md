# dance_mannequin_device

> Summary: Projects a hologram of a dancing character. It can also copy a player's skin and emotes.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to liven up a lobby or to show the winner on a podium. For a character players can talk to, use [character_device](../character_device/README.md), which also compares the options.

## How to use it
This podium shows whoever reaches the goal for 30 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

winner_podium_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Podium:dance_mannequin_device = dance_mannequin_device{}

    @editable
    ShowSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        loop:
            MaybeAgent := GoalTrigger.TriggeredEvent.Await()
            if (Winner := MaybeAgent?):
                Podium.ActivateSkinAndEmoteCapture(Winner)
                Sleep(ShowSeconds)
                Podium.DeactivateSkinAndEmoteCapture()
                Podium.ActivateDefaultPreset()
```

`ActivateSkinAndEmoteCapture(Agent)` dances with that person's skin and emotes. `DeactivateSkinAndEmoteCapture` stops copying the person, and `ActivateDefaultPreset` then returns to the usual dance.

You can prepare three combinations of character and dance in the settings. All three are the same by default, so change them first if `ActivatePreset2` or `ActivatePreset3` should look different.

## Declaration
```verse
# Used to project a hologram of a character performing dance emotes.
dance_mannequin_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates the hologram using *Default Preset* options.
    ActivateDefaultPreset<public>():void = external {}

    # Activates the hologram using *Preset 2* options.
    ActivatePreset2<public>():void = external {}

    # Activates the hologram using *Preset 3* options.
    ActivatePreset3<public>():void = external {}

    # Activates the hologram using `Agent`'s skin and emotes.
    ActivateSkinAndEmoteCapture<public>(Agent:agent):void = external {}

    # Deactivates the hologram.
    DeactivateSkinAndEmoteCapture<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `ActivateDefaultPreset` | Shows the hologram with the *Default Preset* options. |
| `ActivatePreset2` | Shows the hologram with the *Preset 2* options. |
| `ActivatePreset3` | Shows the hologram with the *Preset 3* options. |
| `ActivateSkinAndEmoteCapture` | Shows the hologram with the person's skin and emotes. |
| `DeactivateSkinAndEmoteCapture` | Stops copying the person's skin and emotes. |
