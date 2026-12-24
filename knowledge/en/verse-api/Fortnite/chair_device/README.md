# chair_device

> Summary: A chair players can sit on. You can check who is sitting, seat someone from code, or keep them from standing up.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for musical chairs, scenes where players sit and listen, or as a simple vehicle seat. Seated players stay in place, so it also works for holding someone still during a short scene.

## How to use it
This example keeps a seated player in place until the show is over, then lets them out.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

theater_seat_device := class(creative_device):

    @editable
    Seat:chair_device = chair_device{}

    @editable
    Movie:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    ShowSeconds:float = 12.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Seat.SeatedEvent.Await()
            Seat.DisableExit()
            Movie.Play(Agent)
            # Stop early if the player leaves the seat, for example by being eliminated
            race:
                Sleep(ShowSeconds)
                Seat.ExitedEvent.Await()
            Seat.EnableExit()
            Seat.Eject(Agent)
```

While exiting is disabled, players cannot stand up themselves, so always call `EnableExit` or `Eject` afterwards. `Eject` works even while exiting is disabled.

`Seat(Agent)` seats someone from code. Players who do not meet the requirements are not seated and nothing is returned, so check with `IsSeated`.

### Finding out who is seated
To find the players without a chair when the music stops, look through the chairs for each player.

```verse
# Succeeds if Agent is sitting on any of the chairs
IsOnAnyChair(Agent:agent, Chairs:[]chair_device)<transacts><decides>:void =
    SeatedChairs := for (Chair : Chairs, Chair.IsSeated[Agent]):
        Chair
    SeatedChairs.Length > 0
```

Use `IsOccupied` to know only whether a chair is taken, and `GetSeatedAgent` to get the player sitting there.

## Behavior and notes
- `Disable` also ejects whoever is seated. You cannot use it to turn away new players while keeping the current one.
- `chair_device` is not comparable, so it cannot be a map key or be compared with `=`. To tell chairs apart, wrap each in a class that holds a number ([equality pitfalls](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)).
- Chairs can be moved with `MoveTo`. See [movement workarounds](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md) for carrying a seated player.

## Declaration
```verse
# Creates a chair where `Agent`s can sit.
chair_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` sits on the Chair.
    # Sends the sitting `agent`.
    SeatedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` stops sitting on the Chair.
    # Sends the standing `Agent`.
    ExitedEvent<public>:listenable(agent) = external {}

    # Enables the Chair.
    # An enabled Chair can be interacted with and occupied
    # by any `agent` that meets the requirements.
    Enable<public>():void = external {}

    # Disables the Chair.
    # A disabled Chair cannot be interacted with
    # and any `agent` currently occupying the Chair will be ejected.
    Disable<public>():void = external {}

    # Allows any seated `agent` to leave the chair manually.
    EnableExit<public>():void = external {}

    # Prevents any seated `agent` from leaving the Chair manually.
    # While Exit is disabled, call Eject to force them out.
    DisableExit<public>():void = external {}

    # Makes `Agent` sit on this chair if they meet the requirements.
    Seat<public>(Agent:agent):void = external {}

    # Ejects any `agent` currently in the chair.
    Eject<public>():void = external {}

    # Makes `Agent` exit this chair if they are currently in the chair.
    Eject<public>(Agent:agent):void = external {}

    # Succeeds if `Agent` is currently in the chair .
    IsSeated<public>(Agent:agent)<transacts><decides>:void = external {}

    # Succeeds if the chair is currently occupied.
    IsOccupied<public>()<transacts><decides>:void = external {}

    # Returns the `agent` currently occupying the chair.
    GetSeatedAgent<public>():?agent = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `SeatedEvent` | `listenable(agent)` | Signaled when an `agent` sits on the chair. |
| `ExitedEvent` | `listenable(agent)` | Signaled when an `agent` stops sitting on the chair. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the chair so that any `agent` that meets the requirements can sit on it. |
| `Disable` | Disables the chair and ejects whoever is seated. |
| `EnableExit` | Allows any seated `agent` to leave the chair manually. |
| `DisableExit` | Prevents any seated `agent` from leaving the chair manually. `Eject` still works. |
| `Seat` | Makes `Agent` sit on this chair if they meet the requirements. |
| `Eject` | Ejects whoever is in the chair, or only `Agent` if you pass one. |
| `IsSeated` | Succeeds if `Agent` is currently in the chair. |
| `IsOccupied` | Succeeds if the chair is currently occupied. |
| `GetSeatedAgent` | Returns the `agent` currently occupying the chair, or `false`. |

## Related
- [Musical chairs (learn.gorosuke.net)](https://learn.gorosuke.net/en/mini-game/party/musical-chairs/)
