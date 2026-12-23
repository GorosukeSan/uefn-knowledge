# fort_playspace.GetParticipants

> Summary: Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
GetParticipants<public>()<transacts>:[]agent
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; counts and contents of GetParticipants and GetPlayers): `Counts of GetParticipants and GetPlayers; is the first player in the participants?` → `participants=1 players=1 firstIsParticipant=yes`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 現在の `fort_playspace` の体験に参加している全 `agent` を返す。
getparticipants_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Agents := Playspace.GetParticipants()
        Print("GetParticipants: {Agents.Length} 人")
```
