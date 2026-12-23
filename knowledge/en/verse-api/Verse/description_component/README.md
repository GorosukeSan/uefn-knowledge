# description_component

> Summary: Component that holds the details for an entity, such as name and description.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Presentation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Component that holds the details for an entity, such as name and description.
description_component<native><public> := class<final_super>(component, has_description):
    var Name<override>:message = external {}

    var Description<override>:message = external {}

    var ShortDescription<override>:message = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Name` | `var Name<override>:message = external {}` |  |
| `Description` | `var Description<override>:message = external {}` |  |
| `ShortDescription` | `var ShortDescription<override>:message = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBeginSimulation](OnBeginSimulation.md) |  |
| [OnEndSimulation](OnEndSimulation.md) |  |
