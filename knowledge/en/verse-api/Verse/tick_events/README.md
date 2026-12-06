# tick_events

> Summary: Describes discrete phases of a frame update. Subscribe to members of the tick_events object to run code before or after the physics system has updated your object, allowing you to affect or react to these updates.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Describes discrete phases of a frame update. Subscribe to members of the tick_events object to run code before or after the physics system has updated your object, allowing you to affect or react to these updates.
tick_events<native><public> := class<epic_internal>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PrePhysics` | `PrePhysics<native><public>:execution_listenable = external {}` | Listen `PrePhysics` to run your code before the physics system has updated your object this frame. |
| `PostPhysics` | `PostPhysics<native><public>:execution_listenable = external {}` | Listen `PostPhysics` to run your code after the physics system has updated your object this frame. |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
