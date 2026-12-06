# Playspaces.GetPlayspaceForEntity

> Summary: Returns an associated `fort_playspace` for this entity.  * Fails if this entity is not in the scene, and therefore not associated with a playspace.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Playspaces`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns an associated `fort_playspace` for this entity.  * Fails if this entity is not in the scene, and therefore not associated with a playspace.
(InEntity:entity).GetPlayspaceForEntity<native><public>()<transacts><decides>:fort_playspace
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetPlayspaceForEntity(...)` on a value of `entity`
