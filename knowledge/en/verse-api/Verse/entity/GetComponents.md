# entity.GetComponents

> Summary: Returns the child components belonging to this entity which are accessible from the calling context.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the child components belonging to this entity which are accessible from the calling context.
GetComponents<native><final><public>()<reads>:[]component
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetComponents().Length of entity{}` → `0`
- Partially verified (v44.00, in the editor): `GetComponents of an entity that only had SetGlobalTransform applied` → `2 transform=true`
- Partially verified (v44.00, in the editor): `Read GetComponents().Length in the order: do nothing → GetGlobalTransform (read only) → SetLocalTransform` → `initial=0 afterGet=0 afterSetLocal=2 transform=t globalBefore=(L=0.000000,U=0.000000,F=0.000000)` — second direction: just SetGlobalTransform gave 2 (with a transform)
