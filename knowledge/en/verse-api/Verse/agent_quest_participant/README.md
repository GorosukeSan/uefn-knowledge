# agent_quest_participant

> Summary: A quest participant backed by an agent.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

## Declaration
```verse
# A quest participant backed by an agent.
agent_quest_participant<native><public> := class(quest_participant):
    # The agent this participant represents.
    Agent<native><public>:agent
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Agent` | `Agent<native><public>:agent` | The agent this participant represents. |
