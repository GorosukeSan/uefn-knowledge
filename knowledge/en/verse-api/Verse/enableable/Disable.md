# enableable.Disable

> Summary: Disable this object.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Disable this object.
Disable<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Disable as an enableable (twice) → IsEnabled and CanInteract` → `afterDisable=off twice=off canInteract=false`

## Specification
- Types in the digest that can be disabled: `interactable_component` and 6 other SceneGraph components, 13 character movement components and 17 devices.

## Example
```verse
using { /Verse.org/Simulation }

TurnOff(Target:enableable):void =
    Target.Disable()
```
