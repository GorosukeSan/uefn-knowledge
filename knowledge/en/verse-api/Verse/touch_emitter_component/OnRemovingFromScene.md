# touch_emitter_component.OnRemovingFromScene

> Summary: touch_emitter_component.OnRemovingFromScene
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnRemovingFromScene<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add touch_emitter_component and GetRepresentedEntity → RemoveFromEntity` → `represented=self inScene=false stillOnEntity=false`

## Specification
- In the editor: add `touch_emitter_component`, call `GetRepresentedEntity`, and after `RemoveFromEntity`, `inScene=false stillOnEntity=false` (the component is removed from both the scene and the entity).

## Example
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

onremovingfromscene_example := class(touch_emitter_component):
    OnRemovingFromScene<override>():void =
        (super:)OnRemovingFromScene()
        Print("touch emitter removed")
```
