# touch_emitter_component.OnRemovingFromScene

> Summary: touch_emitter_component.OnRemovingFromScene
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnRemovingFromScene<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add touch_emitter_component and GetRepresentedEntity → RemoveFromEntity` → `represented=self inScene=false stillOnEntity=false`
