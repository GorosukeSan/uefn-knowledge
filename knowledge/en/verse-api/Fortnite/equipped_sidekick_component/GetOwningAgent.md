# equipped_sidekick_component.GetOwningAgent

> Summary: Get the agent that owns this Sidekick.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Get the agent that owns this Sidekick.
GetOwningAgent<native><public>()<transacts><decides>:agent
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
