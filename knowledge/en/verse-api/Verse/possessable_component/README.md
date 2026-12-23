# possessable_component

> Summary: Marks an entity that can be possessed by an agent.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Marks an entity that can be possessed by an agent.
possessable_component<native><public> := class<final_super><epic_internal>(component):
    # Which agent is this entity currently possessed by.
    var<private> Agent<native><final><public>:?agent = external {}

    OnEndSimulation<override>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Agent` | `var<private> Agent<native><final><public>:?agent = external {}` | Which agent is this entity currently possessed by. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnEndSimulation](OnEndSimulation.md) |  |
