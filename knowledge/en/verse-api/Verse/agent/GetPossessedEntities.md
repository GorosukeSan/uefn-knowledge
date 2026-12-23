# agent.GetPossessedEntities

> Summary: All entities possessed by this agent.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## Declaration
```verse
# All entities possessed by this agent.
(InAgent:agent).GetPossessedEntities<public>()<reads>:[]possessable_component = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.GetPossessedEntities(...)` on a value of `agent`

## Behavior in the editor
- v44.00: `GetPossessedEntities().Length of a player` → `1`

## Specification
- the player's `GetPossessedEntities().Length` is 1.

## Example
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

CountPossessed(A:agent):int =
    A.GetPossessedEntities().Length
```
