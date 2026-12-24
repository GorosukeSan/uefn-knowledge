# round_settings_device

> 要約: ラウンド制ゲームの挙動を調整するデバイス。ラウンドごとの `agent` のインベントリや報酬などを定義し、ラウンド開始イベント（`RoundBeginEvent`）と現在のラウンド番号（`RoundNumber`）を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to customize gameplay for any round-based game. It generally defines what happens to the`agent`'s inventory and rewards in each round.
round_settings_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a game round starts.
    RoundBeginEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Enables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
    EnableMatchmaking<public>():void = external {}

    # Disables the ability for players to Matchmake into the Island. Only applies to published games that have matchmaking turned on in the Island settings
    DisableMatchmaking<public>():void = external {}

    # Toggles between `EnableMatchmaking` and `DisableMatchmaking`.
    ToggleMatchmaking<public>():void = external {}

    # Disables all end-round conditions. The round must be ended through calling `EndRound` or a creative event after this is called.
    DisableEndRoundConditions<public>():void = external {}

    # Ends the round immediately with `Agent`'s team set as the winner of the round.
    EndRound<public>(Agent:agent):void = external {}

    # The current round number.
    var<internal> RoundNumber<public>:int = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RoundBeginEvent` | `RoundBeginEvent<public>:listenable(tuple()) = external {}` | ゲームのラウンドが始まったときに通知する。 |
| `RoundNumber` | `var<internal> RoundNumber<public>:int = external {}` | 現在のラウンド番号。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [EnableMatchmaking](EnableMatchmaking.md) | プレイヤーがこのアイランドへマッチメイキングで参加できるようにする。 |
| [DisableMatchmaking](DisableMatchmaking.md) | プレイヤーがこのアイランドへマッチメイキングで参加できないようにする。 |
| [ToggleMatchmaking](ToggleMatchmaking.md) | `EnableMatchmaking` と `DisableMatchmaking` を切り替える。 |
| [DisableEndRoundConditions](DisableEndRoundConditions.md) | すべてのラウンド終了条件を無効にする。以降、ラウンドは `EndRound` かクリエイティブイベントで終了させる必要がある。 |
| [EndRound](EndRound.md) | `Agent` のチームを勝者として、ラウンドを即座に終了する。 |
