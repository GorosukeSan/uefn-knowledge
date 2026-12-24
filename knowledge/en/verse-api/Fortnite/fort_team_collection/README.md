# fort_team_collection

> Summary: Holds all teams on the island. Use it to see who is on which team, move players between teams, and tell friends from enemies.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Teams`

## When to use it
Get it from `GetTeamCollection()` on [fort_playspace](../fort_playspace/README.md). If you only split players once at the start, the island settings and team devices are enough. Use this to change teams during the game, or for mechanics that react only to allies.

## How to use it
This example puts whoever presses the button on the smaller of two teams.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Teams }
using { /Verse.org/Simulation }

# Puts whoever presses the button on the smaller of two teams
team_picker_device := class(creative_device):
    @editable
    JoinButton:button_device = button_device{}

    @editable
    Message:hud_message_device = hud_message_device{}

    JoinedText<localizes>(Number:int):message = "You joined team {Number}"

    OnBegin<override>()<suspends>:void =
        JoinButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Collection := GetPlayspace().GetTeamCollection()
        Teams := Collection.GetTeams()
        if:
            FirstTeam := Teams[0]
            SecondTeam := Teams[1]
            FirstCount := CountOthers(Collection, FirstTeam, Agent)
            SecondCount := CountOthers(Collection, SecondTeam, Agent)
            Index := if (FirstCount <= SecondCount) then 0 else 1
            Collection.AddToTeam[Agent, Teams[Index]]
        then:
            Message.Show(Agent, JoinedText(Index + 1))

    # Does not count the person who pressed
    CountOthers(Collection:fort_team_collection, Team:team, Agent:agent)<transacts>:int =
        Members := Collection.GetAgents[Team] or array{}
        Others := for (Member : Members, Member <> Agent):
            Member
        Others.Length
```

You cannot create a `team` value, so take one from `GetTeams()`. That list starts at 0 while team numbers on screen start at 1, which is why 1 is added for display.

`AddToTeam` also moves players; there is no need to remove them from the old team first. Passing the team they are already on succeeds too (v44.00).

## Behavior and notes
### The list is longer than the teams in use
The length of `GetTeams()` is not the number of teams with players. On v44.00 it returned 100. To handle only teams with someone on them, check the length of `GetAgents[Team]`.

### Friend or enemy
`GetTeamAttitude[A, B]` returns the relation of two agents or two teams as a `team_attitude`: `Friendly` for the same team, `Hostile` for enemies, `Neutral` for neither. It fails for someone who is not on a team.

For a door that lets only allies through, put `GetTeamAttitude[Owner, Visitor] = team_attitude.Friendly` in an `if`.

### Knowing when a team changes
This type has no event for team changes (v44.10). If you move players yourself, continue right after `AddToTeam`. If a [class_and_team_selector_device](../class_and_team_selector_device/README.md) moves them, use its `TeamSwitchedEvent`. To catch changes wherever they come from, use [player_counter_device](../player_counter_device/README.md) ([how to set it up](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)).

## Declaration
```verse
# Collection used to manage `team`s and `agent`s on those teams.
# Use `fort_playspace.GetTeamCollection()` to get the `team_collection` for the active experience.
fort_team_collection<native><public> := interface<epic_internal>:
    # Returns an array of all the `team`s known to this `fort_team_collection`
    GetTeams<public>()<transacts>:[]team

    # Adds `InAgent` to `InTeam`.
    # Fails if `InTeam` is not part of the `fort_team_collection`.
    AddToTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void

    # Succeeds if `InAgent` is on `InTeam`.
    # Fails if:
    #  * `InAgent` is not on `InTeam`.
    #  * `InTeam` is not part of the `fort_team_collection`.
    IsOnTeam<public>(InAgent:agent, InTeam:team)<transacts><decides>:void

    # Returns an array of all `agent`s on `InTeam`.
    # Fails if `InTeam` is not part of the `fort_team_collection`.
    GetAgents<public>(InTeam:team)<transacts><decides>:[]agent

    # Get the `team` that `InAgent` is on.
    # Fails if `InAgent` is not on a team in this `fort_team_collection`.
    GetTeam<public>(InAgent:agent)<transacts><decides>:team

    # Returns the `team_attitude` between `Team1` and `Team2`.
    # Fails if:
    #  * `Team1` is not in this `fort_team_collection`.
    #  * `Team2` is not in this `fort_team_collection`.
    GetTeamAttitude<public>(Team1:team, Team2:team)<transacts><decides>:team_attitude

    # Returns the `team_attitude` between `Agent1` and `Agent2`.
    # Fails if:
    #  * `Agent1` is not on a team in this `fort_team_collection`.
    #  * `Agent2` is not on a team in this `fort_team_collection`.
    GetTeamAttitude<public>(Agent1:agent, Agent2:agent)<transacts><decides>:team_attitude
```

## Functions
| Function | Description |
| --- | --- |
| `GetTeams` | Returns the list of teams. |
| `AddToTeam` | Puts an agent on a team, moving them if needed. Fails for a team not in the collection. |
| `IsOnTeam` | Succeeds if the agent is on the team. |
| `GetAgents` | Returns everyone on the team. Fails for a team not in the collection. |
| `GetTeam` | Returns the agent's team. Fails if they are on none. |
| `GetTeamAttitude` | Returns the relation between two agents or two teams. |

## Related
- [Team balance sample](../../../uefn/06_Samples/TeamBalance.md)
- [Separating areas by team](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)
