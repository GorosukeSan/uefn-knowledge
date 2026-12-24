# barrier_device

> Summary: Creates a wall that stops player movement and weapon fire. You can also let specific players through.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a waiting area before the start, a gate that opens on a condition, or a room for permitted players only. `Disable` and `Enable` remove and restore the wall, so it also works well as the collision of a door. Place the visible door as a separate prop and switch both when it opens.

## How to use it
Which functions you need depends on whether the wall opens for everyone.

- For everyone: remove the wall with `Disable()` and restore it with `Enable()`.
- For chosen players: keep the wall and let a player pass with `AddToIgnoreList(Agent)`.

This example lets only the player who pressed the pass button through, for 10 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

gate_pass_device := class(creative_device):

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    PassButton:button_device = button_device{}

    @editable
    PassSeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{PassButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        spawn{LetThrough(Agent)}

    # Keep the wall and let only this player through
    LetThrough(Agent:agent)<suspends>:void =
        Gate.AddToIgnoreList(Agent)
        Sleep(PassSeconds)
        Gate.RemoveFromIgnoreList(Agent)
```

The wait is `spawn`ed so that every player gets their own 10 seconds. If two players press one after the other, each pass ends at its own time.

If the players to let through are decided by team or class, set the ignored team or class in the Details panel without any code. Use the ignore list when the condition changes during play or differs per person.

## Behavior and notes
- The ignore list only affects movement. Bullets fired by a listed player are still stopped.
- A player removed from the list still passes if they belong to an ignored team or class. If the wall does not stop someone, check the Details panel.
- A player who presses again loses the pass when the first 10 seconds end. To extend it, remember the last press time per player and remove them only when that time has passed.
- When you restart a round, call `RemoveAllFromIgnoreList()` first so that no old pass remains.

## Declaration
```verse
# Creates an impenetrable zone that can block `agent` movement and weapon fire.
barrier_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to the Ignore Team and Ignore Class options. Note: Has no effect on bullets.
    AddToIgnoreList<public>(Agent:agent):void = external {}

    # Removes the specified `agent` from the ignore list. The `agent` will still be ignored if they are on an ignored team or of an ignored class.
    RemoveFromIgnoreList<public>(Agent:agent):void = external {}

    # Removes all `agent`s from the ignore list. `Agent`s will still be ignored if they are on an ignored team or of an ignored class.
    RemoveAllFromIgnoreList<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `AddToIgnoreList` | Adds the specified `agent` to a list of additional `agent`s that the Barrier should ignore. This list is in addition to the Ignore Team and Ignore Class options. Note: Has no effect on bullets. |
| `RemoveFromIgnoreList` | Removes the specified `agent` from the ignore list. The `agent` will still be ignored if they are on an ignored team or of an ignored class. |
| `RemoveAllFromIgnoreList` | Removes all `agent`s from the ignore list. `Agent`s will still be ignored if they are on an ignored team or of an ignored class. |

## Related
- [Notes on how classic devices behave](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
