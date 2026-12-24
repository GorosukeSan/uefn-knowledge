# changing_booth_device

> Summary: A booth where players change their outfit during the game. Verse can tell who enters and leaves.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Place it in a waiting room so players can pick their look before the match. People inside are not watching the game, so the job of your code is to keep the start or an enemy wave from catching them there.

## How to use it
Even after the start button is pressed, this gate stays closed while someone is in the booth.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

wait_for_booth_device := class(creative_device):

    @editable
    Booth:changing_booth_device = changing_booth_device{}

    @editable
    StartButton:button_device = button_device{}

    @editable
    StartGate:barrier_device = barrier_device{}

    @editable
    MaxWaitSeconds:float = 30.0

    var InsideCount:int = 0

    CountChangedEvent:event() = event(){}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Booth.PlayerEnterEvent.Subscribe(OnEntered)
            Booth.PlayerExitEvent.Subscribe(OnExited)
        StartButton.InteractedWithEvent.Await()
        race:
            WaitUntilEmpty()
            Sleep(MaxWaitSeconds)
        StartGate.Disable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    WaitUntilEmpty()<suspends>:void =
        loop:
            if (InsideCount <= 0):
                break
            CountChangedEvent.Await()

    OnEntered(Player:player):void =
        set InsideCount += 1
        CountChangedEvent.Signal()

    OnExited(Player:player):void =
        set InsideCount -= 1
        CountChangedEvent.Signal()
```

The enter and exit events count the people inside. Each change sends `CountChangedEvent`, and the waiting code checks again whether nobody is left.

Someone who never comes out would block the start, so the `race` limits the wait to 30 seconds.

## Declaration
```verse
# Allows players to change their outfit in game!
changing_booth_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a `player` enters the changing booth device.
    PlayerEnterEvent<public>:listenable(player) = external {}

    # Signaled when a `player` exits the changing booth device.
    PlayerExitEvent<public>:listenable(player) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PlayerEnterEvent` | `listenable(player)` | Sends the `player` who entered the booth. |
| `PlayerExitEvent` | `listenable(player)` | Sends the `player` who left the booth. |
