# origin

> Summary: The type for anything that can be the reference point of an entity's position. [SetOrigin](../entity/SetOrigin.md) takes it as its argument.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Since v44.00 an entity itself counts as an `origin`, so you normally just write `Follower.SetOrigin(Target)` and never see the name. You write it when you get the current origin with `GetOrigin[]` and read its position.

## How to use it
```verse
# Where the entity being followed is now
if (Current := Follower.GetOrigin[]):
    Position := Current.GetTransform().Translation
```

## Behavior and notes
- `GetTransform` returns the current world transform on every call. Calling it again after the target moved gave the new position (v44.00).
- You cannot make your own class an `origin`. To use a fixed point, place an entity there and pass it.

## Declaration
```verse
# Interface to provide alternative origin to an entity which is defaulted to its parent. See `transform_component`
origin<native><public> := interface<epic_internal>:
    GetTransform<native_callable><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## Functions
| Function | Description |
| --- | --- |
| `GetTransform` | Returns the world position, rotation and scale of the reference. |

## Related
- [entity_origin](../entity_origin/README.md)
