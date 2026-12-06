# fort_playspace

> Summary: A nested container that scopes objects, style, gameplay rules, visuals, etc. All objects and players in an experience will belong to a fort_playspace. There is typically one `fort_playspace` for an entire experience, though this may change in the future as the platform evolves.  To access the `fort_playspace` for a `creative_device` use `creative_device.GetPlayspace`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Playspaces`

## Declaration
```verse
# A nested container that scopes objects, style, gameplay rules, visuals, etc. All objects and players in an experience will belong to a fort_playspace. There is typically one `fort_playspace` for an entire experience, though this may change in the future as the platform evolves.
# 
# To access the `fort_playspace` for a `creative_device` use `creative_device.GetPlayspace`.
fort_playspace<native><public> := interface<epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetPlayers](GetPlayers.md) | Get all human `player`s that are in the current `fort_playspace`. |
| [GetTeamCollection](GetTeamCollection.md) | Get the `fort_team_collection` for the current `fort_playspace`. |
| [PlayerAddedEvent](PlayerAddedEvent.md) | Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that ent |
| [PlayerRemovedEvent](PlayerRemovedEvent.md) | Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that le |
| [GetParticipants](GetParticipants.md) | Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players |
| [ParticipantAddedEvent](ParticipantAddedEvent.md) | Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that |
| [ParticipantRemovedEvent](ParticipantRemovedEvent.md) | Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` tha |
| [GetHUDController](GetHUDController.md) (extension) | Get the `fort_hud_controller` for the current `fort_playspace`. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
