# FortPlayerUtilities.GetSpectatedAgent

> Summary: Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an agent.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/FortPlayerUtilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the agent a spectator is currently spectating, fails if the spectator isn't spectating or isn't spectating an agent.
(InAgent:agent).GetSpectatedAgent<native><public>()<decides><reads>:agent
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.GetSpectatedAgent(...)` on a value of `agent`
