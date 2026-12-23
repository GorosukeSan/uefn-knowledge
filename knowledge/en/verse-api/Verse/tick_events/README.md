# tick_events

> Summary: Describes discrete phases of a frame update. Subscribe to members of the tick_events object to run code before or after the physics system has updated your object, allowing you to affect or react to these updates.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Describes discrete phases of a frame update. Subscribe to members of the tick_events object to run code before or after the physics system has updated your object, allowing you to affect or react to these updates.
tick_events<native><public> := class<epic_internal>:
    # Listen `PrePhysics` to run your code before the physics system has updated your object this frame.
    PrePhysics<native><public>:execution_listenable = external {}

    # Listen `PostPhysics` to run your code after the physics system has updated your object this frame.
    PostPhysics<native><public>:execution_listenable = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PrePhysics` | `PrePhysics<native><public>:execution_listenable = external {}` | Listen `PrePhysics` to run your code before the physics system has updated your object this frame. |
| `PostPhysics` | `PostPhysics<native><public>:execution_listenable = external {}` | Listen `PostPhysics` to run your code after the physics system has updated your object this frame. |

## Specification
- UEFN, in the editor: subscribing for 1 second gave 30 calls each for `PrePhysics` and `PostPhysics`.

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
