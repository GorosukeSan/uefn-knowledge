# hud_controller_device

> Summary: Hides or shows parts of the standard HUD, such as the health bar or the minimap, for a team or class.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when you can decide in the Details panel what to hide and from whom, as in "no minimap for the seekers", and just want to switch it on and off. The HUD elements themselves cannot be chosen from Verse.

To hide different things for individual players depending on the situation, use `fort_hud_controller`. See [Controlling the standard HUD](../../../uefn/03_UI_Presentation/FortniteHUDControl.md), which also covers how to restore it safely.

## How to use it
What you can change from Verse is who is affected. Here, using a jammer applies this device's HUD settings to that player's team for ten seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hud_jammer_device := class(creative_device):

    @editable
    JammerButton:button_device = button_device{}

    # Choose what to hide in the Details panel
    @editable
    HudController:hud_controller_device = hud_controller_device{}

    @editable
    JamSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        HudController.Disable()
        loop:
            Agent := JammerButton.InteractedWithEvent.Await()
            HudController.UpdateAffectedTeam(Agent)
            HudController.Enable()
            Sleep(JamSeconds)
            HudController.Disable()
            HudController.ResetAffectedTeam()
```

`UpdateAffectedTeam` takes someone on the team, not a team number. For classes, use `UpdateAffectedClass`. The new target stays, so set it back to the Details panel value with `ResetAffectedTeam` or `ResetAffectedClass` when you are done.

## Declaration
```verse
# Used to show or hide parts of the HUD for players or teams. Use this with other devices such as the `hud_message_device`, `map_indicator_device`, and `billboard_device` to control exactly how much information players can see during a game, as well as how and when they see that information.
hud_controller_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the *Affected Class* option to `Agent`'s class.
    UpdateAffectedClass<public>(Agent:agent):void = external {}

    # Sets the *Affected Team* option to `Agent`'s team.
    UpdateAffectedTeam<public>(Agent:agent):void = external {}

    # Resets the *Affected Class* option to its starting value.
    ResetAffectedClass<public>():void = external {}

    # Resets the *Affected Team* option to its starting value.
    ResetAffectedTeam<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `UpdateAffectedClass` | Sets the *Affected Class* option to `Agent`'s class. |
| `UpdateAffectedTeam` | Sets the *Affected Team* option to `Agent`'s team. |
| `ResetAffectedClass` | Resets the *Affected Class* option to its starting value. |
| `ResetAffectedTeam` | Resets the *Affected Team* option to its starting value. |

## Related
- [Controlling the standard HUD](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)
