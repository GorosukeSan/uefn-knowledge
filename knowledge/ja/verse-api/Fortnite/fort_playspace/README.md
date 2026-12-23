# fort_playspace

> 要約: オブジェクト・スタイル・ゲームルール・ビジュアルなどをスコープする入れ子のコンテナ。体験内のすべてのオブジェクトとプレイヤーが属する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# A nested container that scopes objects, style, gameplay rules, visuals, etc. All objects and players in an experience will belong to a fort_playspace. There is typically one `fort_playspace` for an entire experience, though this may change in the future as the platform evolves.
# 
# To access the `fort_playspace` for a `creative_device` use `creative_device.GetPlayspace`.
fort_playspace<native><public> := interface<epic_internal>:
    # Get all human `player`s that are in the current `fort_playspace`.
    GetPlayers<public>()<transacts>:[]player

    # Get the `fort_team_collection` for the current `fort_playspace`.
    GetTeamCollection<public>()<transacts>:fort_team_collection

    # Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that entered the `fort_playspace`.
    PlayerAddedEvent<public>():listenable(player)

    # Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that left the `fort_playspace`.
    PlayerRemovedEvent<public>():listenable(player)

    # Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
    GetParticipants<public>()<transacts>:[]agent

    # Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that entered the `fort_playspace`.
    ParticipantAddedEvent<public>():listenable(agent)

    # Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` that left the `fort_playspace`.
    ParticipantRemovedEvent<public>():listenable(agent)
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetPlayers](GetPlayers.md) | Get all human `player`s that are in the current `fort_playspace`. |
| [GetTeamCollection](GetTeamCollection.md) | Get the `fort_team_collection` for the current `fort_playspace`. |
| [PlayerAddedEvent](PlayerAddedEvent.md) | Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that ent |
| [PlayerRemovedEvent](PlayerRemovedEvent.md) | Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that le |
| [GetParticipants](GetParticipants.md) | Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players |
| [ParticipantAddedEvent](ParticipantAddedEvent.md) | Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that |
| [ParticipantRemovedEvent](ParticipantRemovedEvent.md) | Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` tha |
| [GetHUDController](GetHUDController.md)（拡張） | Get the `fort_hud_controller` for the current `fort_playspace`. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
