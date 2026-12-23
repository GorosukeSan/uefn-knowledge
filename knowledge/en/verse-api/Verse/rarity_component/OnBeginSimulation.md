# rarity_component.OnBeginSimulation

> Summary: rarity_component.OnBeginSimulation
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnBeginSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Default Rarity of rarity_component{}` → `default=other(common?)`

## Specification
- `Rarity` right after attaching is the base `rarity{}`. It matches none of `uncommon`, `rare`, `epic` or `legendary` (UEFN editor record). Passing `Rarity := ...` at construction starts with that value.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_rarity := class(rarity_component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("rarity ready")
```
