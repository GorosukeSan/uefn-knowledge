# npc_behavior.OnEnd

> Summary: This function is called when the NPC is removed from the simulation.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# This function is called when the NPC is removed from the simulation.
OnEnd<native_callable><public>():void = external {}
```

## Properties (from the declaration)
- Called from native code (many of these are meant to be overridden, for example event receivers)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
