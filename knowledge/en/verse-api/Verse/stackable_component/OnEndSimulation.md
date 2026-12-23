# stackable_component.OnEndSimulation

> Summary: stackable_component.OnEndSimulation
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromEntity with StackSize 4 → the value, and SetStackSize(7) afterwards` → `afterRemove(inScene=false simulating=false) size=4 setAfterRemove=7`

## Specification
- The value remains after removal, and `SetStackSize` works too. Removing with `StackSize` 4 gives `size=4`, then `SetStackSize(7)` gives `7` (UEFN editor record: `afterRemove(inScene=false simulating=false) size=4 setAfterRemove=7`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_stackable := class(basic_stackable_component):
    OnEndSimulation<override>():void =
        Print("stackable removed with {StackSize}")
        (super:)OnEndSimulation()
```
