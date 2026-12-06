# npc_behavior.OnBegin

> Summary: This function is called when the NPC is added to the simulation.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# This function is called when the NPC is added to the simulation.
OnBegin<native_callable><public>()<suspends>:void = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Called from native code (many of these are meant to be overridden, for example event receivers)
