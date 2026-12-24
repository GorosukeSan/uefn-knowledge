# stat_powerup_device

> Summary: A powerup that raises or lowers a stat, such as a score, for the player who picks it up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for coins that add points or trap items that cost some. Which stat it changes is set in the Details panel. If there is nothing to pick up, changing the stat directly from code is simpler.

Spawning and granting from code are shared by all powerups and covered in [powerup_device](../powerup_device/README.md).

## How to use it
Each time the treasure chest is opened, a random amount is given.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

treasure_chest_device := class(creative_device):

    @editable
    ChestButton:button_device = button_device{}

    @editable
    Treasure:stat_powerup_device = stat_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ChestButton.InteractedWithEvent.Subscribe(OnOpened)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnOpened(Agent:agent):void =
        # 5, 10 or 15
        Treasure.SetMagnitude(5.0 * GetRandomInt(1, 3))
        Treasure.Pickup(Agent)
```

Choose the stat in *Stat To Apply* in the Details panel (score by default). As placed, the powerup also appears on the island when the game starts, and anyone who touches it picks it up. If only code should grant it, place the device where players cannot reach it.

`SetMagnitude` takes the amount added to or removed from the stat. Set the amount first, then call `Pickup`. In the other order, the new amount only applies the next time it is given.

## Declaration
```verse
# Used to increase or decrease a stat for an `agent`.
stat_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
    GetMagnitude<public>()<transacts>:float = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `SetMagnitude` | Sets the amount added to or removed from the stat, clamped to the minimum and maximum of the device. Effects already applied do not change. |
| `GetMagnitude` | Returns the amount added to or removed from the stat. |

## Related
- [powerup_device](../powerup_device/README.md)
