# agent

> Summary: agent
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
agent<native><public> := class<unique><epic_internal>(entity):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetPossessedEntities](GetPossessedEntities.md) (extension) | All entities possessed by this agent. |
| [IsEntityPossessed](IsEntityPossessed.md) (extension) | Checks if an entity is possessed. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `How the player looks as an entity when viewed as an agent (scene, parent, children, number of components)` → `isPlayer=true inScene=true parentIsSim=false children=1 components=4`
