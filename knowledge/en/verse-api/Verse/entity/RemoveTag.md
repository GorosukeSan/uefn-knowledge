# entity.RemoveTag

> Summary: Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveTag K1 twice (keep K2)` → `first=ok again=fail stillContains=true`
- Partially verified (v44.00, in the editor): `Boundary input of passing another entity's tag_key (Y.RemoveTag[X's key]), and RemoveTag on the owner afterward` → `Y.RemoveTag(KX)=fail yHas=t xHas=t X.RemoveTag(KX)=ok Y.RemoveTag(KY)=ok` — second direction: calling RemoveTag twice on K1 gave first=ok, again=fail
