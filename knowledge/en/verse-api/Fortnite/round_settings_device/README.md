# round_settings_device

> Summary: Used to customize gameplay for any round-based game. It generally defines what happens to the`agent`'s inventory and rewards in each round.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to customize gameplay for any round-based game. It generally defines what happens to the`agent`'s inventory and rewards in each round.
round_settings_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RoundBeginEvent` | `RoundBeginEvent<public>:listenable(tuple()) = external {}` | Signaled when a game round starts. |
| `RoundNumber` | `var<internal> RoundNumber<public>:int = external {}` | The current round number. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [EnableMatchmaking](EnableMatchmaking.md) | Enables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turn |
| [DisableMatchmaking](DisableMatchmaking.md) | Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking tur |
| [ToggleMatchmaking](ToggleMatchmaking.md) | Toggles between `EnableMatchmaking` and `DisableMatchmaking`. |
| [DisableEndRoundConditions](DisableEndRoundConditions.md) | Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is |
| [EndRound](EndRound.md) | Ends the round immediately with `Agent`'s team set as the winner of the round. |
