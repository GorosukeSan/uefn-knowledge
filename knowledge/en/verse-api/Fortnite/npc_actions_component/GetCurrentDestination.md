# npc_actions_component.GetCurrentDestination

> Summary: Return the current destination of the character.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Return the current destination of the character.
GetCurrentDestination<native><public>()<transacts><decides>:(/Verse.org/SpatialMath:)vector3
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
