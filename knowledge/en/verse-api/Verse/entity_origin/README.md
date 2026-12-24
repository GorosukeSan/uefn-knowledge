# entity_origin

> Summary: A wrapper for using an entity as a reference point. Since v44.00 you can pass the entity directly and do without it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Up to v43.12, [SetOrigin](../entity/SetOrigin.md) did not accept an entity as it was, so it had to be wrapped in this type. To update old code, just remove the wrapper.

## How to use it
```verse
# Up to v43.12
Follower.SetOrigin(entity_origin{Entity := Target})

# From v44.00
Follower.SetOrigin(Target)
```

## Behavior and notes
- The wrapped form still works in v44.00, so there is no hurry to change it.
- If the target moves after you wrap it, `GetTransform()` changes too. It does not remember the position at the time of wrapping (v44.00).

## Declaration
```verse
# class to provide alternative origin to the 'transform_component' as an entity
entity_origin<native><public> := class<final>(origin):
    @editable
    Entity<native><public>:entity

    GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Entity` `@editable` | `entity` | The entity to use as the reference. |

## Functions
| Function | Description |
| --- | --- |
| `GetTransform` | Returns the entity's world position, rotation and scale. |

## Related
- [origin](../origin/README.md)
