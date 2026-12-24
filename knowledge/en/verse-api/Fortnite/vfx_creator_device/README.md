# vfx_creator_device

> Summary: Lets you design your own effect in the Details panel, from particle shapes to colors. It can play in place or attached to players.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for simple effects such as an aura or smoke without opening Niagara. If a ready-made one will do, [vfx_spawner_device](../vfx_spawner_device/README.md) is easier. For anything elaborate, use Niagara ([Niagara and character effects](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)).

## How to use it
Touching the altar gives the player an aura for ten seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

altar_aura_device := class(creative_device):

    @editable
    Altar:button_device = button_device{}

    # Turn on Stick to Player
    @editable
    Aura:vfx_creator_device = vfx_creator_device{}

    @editable
    AuraSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Altar.InteractedWithEvent.Await()
            spawn{GiveAura(Agent)}

    # Count ten seconds for each player
    GiveAura(Agent:agent)<suspends>:void =
        Aura.Begin(Agent)
        Sleep(AuraSeconds)
        Aura.End(Agent)
```

The wait runs in a `spawn`, so another player who touches the altar during those ten seconds gets an aura too. If the same player touches it again, the aura still ends ten seconds after the first touch.

The functions that take a player only work with *Stick to Player* turned on in the Details panel. It is off by default. *Start Effects When Enabled* is on by default, so turn it off if nothing should show before the altar is touched. None of the functions reports whether it worked, so check *Stick to Player* first when nothing happens.

| To do this | At the device | One player | Everyone |
| --- | --- | --- | --- |
| Start | `Begin()` | `Begin(Agent)` | `BeginForAll()` |
| Stop | `End()` | `End(Agent)` | `EndForAll()` |
| Switch between start and stop | `Toggle()` | `Toggle(Agent)` | `ToggleForAll()` |
| Freeze or resume | `TogglePause()` | `TogglePause(Agent)` | `TogglePauseForAll()` |

### Taking it off and putting it back
`End` stops the effect. `Remove` takes it off the player and keeps playing it at the device. Use `Remove` for something like returning a torch to its stand, and `End` when it should just disappear.

No function tells you whether the effect is playing (v44.10), so calling `Toggle` from several places makes it hard to know the state. Where the state matters, use `Begin` and `End`.

## Declaration
```verse
# Used to create and customize your own visual effects. This is more flexible than the `vfx_spawner_device`, which gives you a selection of pre-made visual effects to choose from but limits how much you can customize or change those effects.
vfx_creator_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Toggles between `Enable` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Starts playing the effect.
    Begin<public>():void = external {}

    # Starts the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    Begin<public>(Agent:agent):void = external {}

    # Starts the effect at every `agent`'s location. This option is only valid if *Stick to Player* is enabled.
    BeginForAll<public>():void = external {}

    # Ends playing the effect.
    End<public>():void = external {}

    # Ends the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    End<public>(Agent:agent):void = external {}

    # Ends the effect at every `agent`'s locations. This option is only valid if *Stick to Player* is enabled.
    EndForAll<public>():void = external {}

    # Toggles between `Begin` and `End`.
    Toggle<public>():void = external {}

    # Toggles between `Begin` and `End`.
    Toggle<public>(Agent:agent):void = external {}

    # Toggles between `BeginForAll` and `EndForAll`.
    ToggleForAll<public>():void = external {}

    # Pauses the effect if the effect is running. If the effect is paused, unpauses the effect. Pausing an effect causes the effect to freeze in place.
    TogglePause<public>():void = external {}

    # Pauses the effect at `Agent`'s locations if it is playing, or resumes the effect if it is paused.
    # When paused the effect freezes in place.
    TogglePause<public>(Agent:agent):void = external {}

    # Pauses the effect at every `agent`'s locations if it is playing, or resumes the effect if it is paused.
    # When paused the effect freezes in place.
    TogglePauseForAll<public>():void = external {}

    # Removes the effect from `Agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
    Remove<public>(Agent:agent):void = external {}

    # Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
    RemoveFromAll<public>():void = external {}

    # Spawns the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    SpawnAt<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `ToggleEnabled` | Toggles between `Enable` and `Disable`. |
| `Begin` | Starts playing the effect, or at `Agent`'s location if you pass one (*Stick to Player* only). |
| `BeginForAll` | Starts the effect at every `agent`'s location (*Stick to Player* only). |
| `End` | Ends the effect, or only `Agent`'s if you pass one (*Stick to Player* only). |
| `EndForAll` | Ends the effect at every `agent`'s location (*Stick to Player* only). |
| `Toggle` | Toggles between `Begin` and `End`. |
| `ToggleForAll` | Toggles between `BeginForAll` and `EndForAll`. |
| `TogglePause` | Freezes the effect in place or resumes it, only for `Agent` if you pass one. |
| `TogglePauseForAll` | Freezes or resumes the effect at every `agent`'s location. |
| `Remove` | Removes the effect from `Agent` and continues playing it at the device (*Stick to Player* only). |
| `RemoveFromAll` | Removes the effect from everyone and continues playing it at the device (*Stick to Player* only). |
| `SpawnAt` | Spawns the effect at `Agent`'s location (*Stick to Player* only). |

## Related
- [Niagara and character effects](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
