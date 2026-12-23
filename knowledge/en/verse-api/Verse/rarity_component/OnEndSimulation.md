# rarity_component.OnEndSimulation

> Summary: rarity_component.OnEndSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `RemoveFromParent an entity with a rarity_component whose Rarity is epic` → `rarityAfterRemove=epic inScene=false`

## Specification
- Even after `RemoveFromParent` on an entity with `Rarity` set to `epic`, `Rarity` stays `epic` and `inScene=false` (UEFN editor record). The value is not lost after removal.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_rarity := class(rarity_component):
    OnEndSimulation<override>():void =
        Print("rarity removed")
        (super:)OnEndSimulation()
```
