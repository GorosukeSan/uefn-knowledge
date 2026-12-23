# icon_component

> Summary: Component that holds an icon for an entity.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Component that holds an icon for an entity.
icon_component<native><public> := class<final_super>(component, has_icon):
    var Icon<override>:texture = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Icon` | `var Icon<override>:texture = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
