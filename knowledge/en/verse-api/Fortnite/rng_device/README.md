# rng_device

> Summary: Picks a number like a die and tells you whether it won or lost.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when players should see the roll, as in a roulette or a lottery. The range is set by *Value Limit 1* and *Value Limit 2* and the winning line by *Winning Value*, all in the Details panel.

Verse does not receive the number itself (v44.10). If all you need is a number, `GetRandomInt` or `GetRandomFloat` is shorter and gives the result at once ([Random numbers](https://learn.gorosuke.net/en/verse-math/number/random/)).

## How to use it
A button draws the lottery and a win gives the player a prize.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

lottery_device := class(creative_device):

    @editable
    DrawButton:button_device = button_device{}

    @editable
    Lottery:rng_device = rng_device{}

    @editable
    PrizeGranter:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := DrawButton.InteractedWithEvent.Await()
            Lottery.Activate(Agent)
            IsWin := race:
                block:
                    Lottery.WinEvent.Await()
                    true
                block:
                    Lottery.LoseEvent.Await()
                    false
                block:
                    # Give up if no result arrives
                    Sleep(10.0)
                    # Keep a late result from reaching the next player
                    Lottery.Cancel()
                    false
            if (IsWin?):
                PrizeGranter.GrantItem(Agent)
```

By default a roll gives a number from 0 to 6, and 4 or more wins. Change the range with *Value Limit 1* and *Value Limit 2* and the threshold with *Winning Value* in the Details panel.

The line that calls `Activate` does not give you the result. It arrives later as an event, sometimes after more than three seconds (v44.00). The events do not say who rolled, so handling one player at a time, as here, keeps you from rewarding the wrong one.

### Highest and lowest
The highest number also sends `RolledMaxEvent` and the lowest `RolledMinEvent`. These come in addition to the win or lose event, so rolling the lowest sends both `LoseEvent` and `RolledMinEvent`. If the lowest is a special penalty, make sure it does not stack with the normal loss.

## Behavior and notes
- Calling `Activate` again while a roll is in progress does not give you one result per call. Ten calls 0.6 seconds apart gave two results (v44.00).
- After `Cancel`, no result event arrives. The same goes for `Activate` while disabled (v44.00). If you `Await` the result, limit how long you wait as the example does.

## Declaration
```verse
# Used to generate random numbers between a minimum and maximum value. Events are signaled when numbers are generated.
# * *Value Limit 1* is the minimum value for generation.
# * *Value Limit 2* is the maximum value for generation.
rng_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the generated number >= *Winning Value*.
    WinEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number < *Winning Value*.
    LoseEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number = maximum.
    RolledMaxEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number = minimum.
    RolledMinEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Randomly generate a number between *Value Limit 1* and *Value Limit 2*.
    #  * If the number is >= *Winning Value* then `WinEvent` is fired.
    #  * If the number is < *Winning Value* then `LoseEvent` is fired.
    #  * If the number = minimum then `RolledMinEvent` is fired.
    #  * If the number = maximum then `RolledMaxEvent` is fired.
    #  * `Agent` is used as the Instigator of the roll event.
    Activate<public>(Agent:agent):void = external {}

    # Randomly roll a number within the configured min + max value range.
    #  * If the number is >= *Winning Value* then `WinEvent` is fired.
    #  * If the number is < *Winning Value* then `LoseEvent` is fired.
    #  * If the number = minimum then `RolledMinEvent` is fired.
    #  * If the number = maximum then `RolledMaxEvent` is fired.
    Activate<public>():void = external {}

    # Cancels the active number generation.
    Cancel<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `WinEvent` | `listenable(tuple())` | Signaled when the generated number is *Winning Value* or higher. |
| `LoseEvent` | `listenable(tuple())` | Signaled when the generated number is lower than *Winning Value*. |
| `RolledMaxEvent` | `listenable(tuple())` | Signaled when the generated number is the maximum. |
| `RolledMinEvent` | `listenable(tuple())` | Signaled when the generated number is the minimum. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Activate` | Rolls a number between *Value Limit 1* and *Value Limit 2*. `Agent`, if passed, is the one who rolled. |
| `Cancel` | Cancels the active number generation. |

## Related
- [Random numbers (learn.gorosuke.net)](https://learn.gorosuke.net/en/verse-math/number/random/)
