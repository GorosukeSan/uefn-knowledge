# fort_playspace.PlayerRemovedEvent

> Summary: Signaled when a player leaves the island. Use it to stop work running for that player and to drop them from your records.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that left the `fort_playspace`.
PlayerRemovedEvent<public>():listenable(player)
```

## How to use it
To stop ongoing work when someone leaves, put a function that waits for their departure on one side of a `race`. Here the room reopens as soon as the challenger leaves, without waiting for the remaining time.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# A solo challenge that ends on time-out or when that player leaves
solo_challenge_device := class(creative_device):
    @editable
    StartButton:button_device = button_device{}

    @editable
    RoomBarrier:barrier_device = barrier_device{}

    @editable
    TimeLimit:float = 60.0

    OnBegin<override>()<suspends>:void =
        RoomBarrier.Disable()
        loop:
            Challenger := StartButton.InteractedWithEvent.Await()
            RunChallenge(Challenger)

    RunChallenge(Challenger:agent)<suspends>:void =
        RoomBarrier.Enable()
        # Reopens the room however the challenge ends
        defer:
            RoomBarrier.Disable()
        race:
            Sleep(TimeLimit)
            AwaitLeave(GetPlayspace(), Challenger)

    AwaitLeave(Playspace:fort_playspace, Target:agent)<suspends>:void =
        loop:
            Leaver := Playspace.PlayerRemovedEvent().Await()
            if (Leaver = Target, not Leaver.IsActive[]):
                break
```

The event arrives for anyone who leaves, so compare each time with the player you are waiting for. With the cleanup in `defer`, time-out and departure go through the same code.

## It can arrive when nobody left
At the start of the game it can arrive for a player who is still there. Erasing records on the event alone would wipe the state of someone who is playing. Confirm with `not Player.IsActive[]` before cleaning up.

## What not to do for someone who left
Save data of a player who has left cannot be written. Save when the score changes instead of all at once on departure. UI you showed them does not need `RemoveWidget`; just drop their widgets from the map that remembers them.

## Related
- [Cleaning up after a player leaves](../../../uefn/04_Gameplay_Platform/PlayerLeaveCleanup.md)
- [Handling save data](../../../uefn/04_Gameplay_Platform/SaveDataOperations.md)
