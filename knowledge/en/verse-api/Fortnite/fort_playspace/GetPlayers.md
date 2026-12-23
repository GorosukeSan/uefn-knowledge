# fort_playspace.GetPlayers

> Summary: Get all human `player`s that are in the current `fort_playspace`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# Get all human `player`s that are in the current `fort_playspace`.
GetPlayers<public>()<transacts>:[]player
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Number of GetPlayers / GetParticipants` → `players=1 participants=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 島にいるプレイヤーの一覧（GetParticipants は AI などの参加者も含む）。
getplayers_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Players := Playspace.GetPlayers()
        Print("GetPlayers: {Players.Length} 人")
```
