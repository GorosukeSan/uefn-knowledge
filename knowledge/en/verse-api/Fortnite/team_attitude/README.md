# team_attitude

> Summary: A generic set of team attitudes. Use this enum to model relationship behavior between your experience's agents/teams.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Teams`

## Declaration
```verse
# A generic set of team attitudes. Use this enum to model relationship behavior between your experience's agents/teams.
team_attitude<native><public> := enum:
    # Agents/teams are friends. In Fortnite games two `agent`s on the same `team` are `friendly`.
    Friendly
    # Agents/teams are neutral. In Fortnite games items and AI not belonging to a `friendly` or `hostile` team are `neutral`.
    Neutral
    # Agents/teams are hostile. In fortnite games two `agent`s on opposing `team`s are `hostile`.
    Hostile
```
