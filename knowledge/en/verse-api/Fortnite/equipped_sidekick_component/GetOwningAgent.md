# equipped_sidekick_component.GetOwningAgent

> Summary: Get the agent that owns this Sidekick.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Get the agent that owns this Sidekick.
GetOwningAgent<native><public>()<transacts><decides>:agent
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
