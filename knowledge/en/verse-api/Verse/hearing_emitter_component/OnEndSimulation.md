# hearing_emitter_component.OnEndSimulation

> Summary: hearing_emitter_component.OnEndSimulation
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Perception`

## Declaration
```verse
OnEndSimulation<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveFromEntity a detected emitter → events received` → `beforeRemove=[] afterRemove=[]`
