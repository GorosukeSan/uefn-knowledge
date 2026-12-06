# possessable_component

> Summary: Marks an entity that can be possessed by an agent.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Marks an entity that can be possessed by an agent.
possessable_component<native><public> := class<final_super><epic_internal>(component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Agent` | `var<private> Agent<native><final><public>:?agent = external {}` | Which agent is this entity currently possessed by. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnEndSimulation](OnEndSimulation.md) |  |
