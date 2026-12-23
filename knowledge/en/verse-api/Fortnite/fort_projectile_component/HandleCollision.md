# fort_projectile_component.HandleCollision

> Summary: Method to tell the component a collision happened
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
# Method to tell the component a collision happened
HandleCollision<native><public>(Result:projectile_impact_result):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to OnImpactEvent → HandleCollision (with position and normal values) → contents of the event → does it disappear after LifetimeAfterStop 0.5 seconds?` → `events=1/1 last=(L=1.000000,U=2.000000,F=3.000000) hit=none inScene=1->1`
