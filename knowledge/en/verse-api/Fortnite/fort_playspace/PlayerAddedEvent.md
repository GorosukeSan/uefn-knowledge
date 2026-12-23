# fort_playspace.PlayerAddedEvent

> Summary: Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that entered the `fort_playspace`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that entered the `fort_playspace`.
PlayerAddedEvent<public>():listenable(player)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to PlayerAdded / PlayerRemoved / ParticipantAdded / ParticipantRemoved for 1 second (nobody joins or leaves)` → `events=0`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

playeraddedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(OnEvent)

    OnEvent(Who:player):void =
        Print("プレイヤーが参加した")
```
