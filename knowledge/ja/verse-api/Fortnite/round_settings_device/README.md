# round_settings_device

> 要約: ラウンド制ゲームの挙動を調整するデバイス。ラウンドごとの `agent` のインベントリや報酬などを定義し、ラウンド開始イベント（`RoundBeginEvent`）と現在のラウンド番号（`RoundNumber`）を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to customize gameplay for any round-based game. It generally defines what happens to the`agent`'s inventory and rewards in each round.
round_settings_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RoundBeginEvent` | `RoundBeginEvent<public>:listenable(tuple()) = external {}` | Signaled when a game round starts. |
| `RoundNumber` | `var<internal> RoundNumber<public>:int = external {}` | The current round number. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [EnableMatchmaking](EnableMatchmaking.md) | Enables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turn |
| [DisableMatchmaking](DisableMatchmaking.md) | Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking tur |
| [ToggleMatchmaking](ToggleMatchmaking.md) | Toggles between `EnableMatchmaking` and `DisableMatchmaking`. |
| [DisableEndRoundConditions](DisableEndRoundConditions.md) | Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is |
| [EndRound](EndRound.md) | Ends the round immediately with `Agent`'s team set as the winner of the round. |
