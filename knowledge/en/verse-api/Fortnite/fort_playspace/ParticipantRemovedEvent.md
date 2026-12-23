# fort_playspace.ParticipantRemovedEvent

> Summary: Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` that left the `fort_playspace`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` that left the `fort_playspace`.
ParticipantRemovedEvent<public>():listenable(agent)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Subscribe to PlayerAdded / PlayerRemoved / ParticipantAdded / ParticipantRemoved for 1 second (nobody joins or leaves)` → `events=0` (subscribing and Cancel cause no error)

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

participantremovedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        GetPlayspace().ParticipantRemovedEvent().Subscribe(OnEvent)

    OnEvent(Who:agent):void =
        Print("参加者が減った")
```
