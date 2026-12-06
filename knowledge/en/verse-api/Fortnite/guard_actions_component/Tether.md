# guard_actions_component.Tether

> Summary: Tether the NPC to a position. 'Radius' is in centimeters.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Tether the NPC to a position.
# 'Radius' is in centimeters.
Tether<native><public>(Location:(/Verse.org/SpatialMath:)vector3, Radius:float):void

# Tether the NPC to an entity.
# 'Radius' is in centimeters.
Tether<native><public>(Target:entity, Radius:float):void
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
